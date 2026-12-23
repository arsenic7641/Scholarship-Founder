import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { setTimeout as sleep } from "node:timers/promises";
import test from "node:test";

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
}

async function startApp(t, origin = "") {
  const socket = createServer();
  const port = await listen(socket);
  await new Promise((resolve) => socket.close(resolve));
  const address = "http://127.0.0.1:" + port;
  const child = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port),
  ], { env: { ...process.env, AALOKA_API_ORIGIN: origin, NEXT_TELEMETRY_DISABLED: "1" }, stdio: "inherit" });
  t.after(async () => {
    if (child.exitCode === null && !child.signalCode) {
      const done = once(child, "exit");
      child.kill();
      await done;
    }
  });
  for (let i = 0; i < 100 && child.exitCode === null; i++) {
    try {
      if ((await fetch(address + "/photo-credits")).ok) return (path) => fetch(address + path);
    } catch { /* Boot in progress. */ }
    await sleep(100);
  }
  throw new Error("Next.js did not start. Run npm run build first.");
}

test("preview search and program details share the existing catalog", async (t) => {
  const get = await startApp(t);
  const query = "?city=wuhan&degree=master&language=english&lang=en";
  const result = await (await get("/api/search" + query)).json();
  assert.equal(result.source, "preview");
  assert.equal(result.exactGroups.length, 6);
  assert.equal(result.totalExactPrograms, 90);
  assert.equal(result.availableUniversityIds.length, 10);
  for (const program of result.exactGroups.flatMap((group) => group.programs)) {
    assert.equal(program.language, "english");
    assert.equal(program.degree, "master");
    assert.ok(program.availableDegrees.includes("master"));
  }
  assert.match(await (await get("/search" + query)).text(), /6 schools · 90 programs/);
  const major = await (await get("/api/search?major=computing&city=wuhan")).json();
  assert.ok(major.totalExactPrograms && major.totalRelatedPrograms);
  const exact = new Set(major.exactGroups.flatMap((g) => g.programs.map((p) => p.id)));
  for (const group of major.relatedGroups) assert.ok(group.programs.every((p) => !exact.has(p.id)));
  const school = await (await get("/api/universities/hust")).json();
  assert.equal(school.programs.length, school.programCount);
  assert.equal((await get("/api/universities/unknown")).status, 404);
  for (const invalid of ["city=unknown", "lang=fr", "city=wuhan&city=kunming", "tuition=-1", "years=0", "bad=x"]) {
    assert.equal((await get("/api/search?" + invalid)).status, 400);
  }
});

test("V2 mode uses the published API, scopes admissions and never substitutes preview data", async (t) => {
  const cycle = "2027-2028";
  const evidence = {
    verification_status: "verified",
    source: { academic_cycle: cycle, source_url: "https://example.org/catalog" },
    university_id: "U1",
  };
  const offer = {
    ...evidence, academic_cycle: cycle, myanmar_eligibility: "confirmed", lifecycle_status: "open",
    pathway: "scholarship", program_id: "P100",
  };
  const tables = {
    universities: [{ ...evidence, name_en: "Huazhong University of Science and Technology", city: "Wuhan" }],
    programs: Array.from({ length: 101 }, (_, i) => ({
      ...evidence, program_id: "P" + i, program_name_en: "Example program " + i, degree_level: "Master",
      teaching_language: "English", duration_years: "2",
    })),
    admissions: [offer, { ...offer, program_id: "P0", university_id: "U2" },
      { ...offer, program_id: "P1", academic_cycle: "2026-2027" },
      { ...offer, program_id: "P2", myanmar_eligibility: "pending" },
      { ...offer, program_id: "P3", lifecycle_status: "closed" }],
    scholarships: [{ ...evidence, scholarship_id: "S1", name_en: "Test award" }],
    notices: [{ ...evidence, notice_id: "N1", title_en: "Test bulletin" }],
  };
  let failure = false;
  const api = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const [,, version, resource] = url.pathname.split("/");
    const data = tables[resource];
    if (failure || !data || version !== "v1") return res.writeHead(503).end();
    const offset = Number(url.searchParams.get("offset"));
    const limit = Number(url.searchParams.get("limit"));
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ total: data.length, items: data.slice(offset, offset + limit), offset, limit }));
  });
  const port = await listen(api);
  t.after(() => api.close());
  const get = await startApp(t, "http://127.0.0.1:" + port);
  const result = await (await get("/api/search?scholarship=true&city=wuhan")).json();
  assert.equal(result.source, "backend");
  assert.equal(result.totalExactPrograms, 1);
  assert.equal(result.exactGroups[0].programs[0].id, "P100");
  assert.equal((await (await get("/api/universities/hust")).json()).programs.length, 101);
  assert.equal((await (await get("/api/universities")).json()).items.length, 1);
  assert.equal((await (await get("/api/notices")).json()).items[0].title.en, "Test bulletin");
  assert.equal((await (await get("/api/scholarships")).json()).items[0].title.en, "Test award");
  assert.match(await (await get("/?lang=en")).text(), /Test bulletin/);
  assert.match(await (await get("/universities/hust?lang=en")).text(), /Example program 100/);
  assert.match(await (await get("/search?scholarship=true&lang=en")).text(), /Example program 100/);
  tables.programs[0].publication_status = "draft";
  tables.programs[1].verification_status = "pending";
  tables.programs[2].source = { ...evidence.source, academic_cycle: "2026-2027" };
  tables.programs[3].source = { ...evidence.source, source_url: "http://example.org/insecure" };
  const checked = await (await get("/api/universities/hust")).json();
  assert.equal(checked.programCount, 97);
  assert.ok(checked.programs.every((p) => !["P0", "P1", "P2", "P3"].includes(p.id)));
  assert.equal((await get("/api/admin/candidates")).status, 404);
  tables.universities.length = 0;
  assert.deepEqual((await (await get("/api/search")).json()).exactGroups, []);
  assert.equal((await get("/universities/hust")).status, 404);
  assert.match(await (await get("/?lang=en")).text(), /No published entries yet/);
  failure = true;
  assert.equal((await get("/api/search")).status, 503);
  assert.match(await (await get("/search?lang=en")).text(), /temporarily unavailable/);
});
