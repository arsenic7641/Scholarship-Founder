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

test("Phase 2 links keep the locale and search remembers its navigation context", async (t) => {
  const get = await startApp(t);
  const homepage = await (await get("/?lang=en")).text();
  for (const section of ["scholarships", "notices", "guidance", "resources", "community"]) {
    const link = "/" + section + "?lang=en";
    assert.ok(homepage.includes('href="' + link + '"'), link);
    assert.equal((await get(link)).status, 200, link);
  }
  const results = await (await get("/search?from=notices&lang=en")).text();
  assert.match(results, /<a\b(?=[^>]*href="\/notices\?lang=en")(?=[^>]*aria-current="page")[^>]*>/);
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
    pathway: "scholarship", program_id: "P100", offer_id: "offer100", scholarship_id: "S1",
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
    "program-funding": [{ program_id: "P100", match: "direct", offer_ids: ["offer100"], rule_source_urls: [] }],
    scholarships: [{ ...evidence, scholarship_id: "S1", name_en: "Test award" }],
    notices: [{ ...evidence, notice_id: "N1", title_en: "Test bulletin" }],
  };
  let failure = false;
  const api = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const [,, version, resource] = url.pathname.split("/");
    if (resource === "program-funding" &&
        (url.searchParams.get("university_id") !== "U1" ||
         url.searchParams.get("academic_cycle") !== cycle ||
         url.searchParams.get("pathway") !== "scholarship" ||
         url.searchParams.get("scholarship_id") !== "S1")) return res.writeHead(400).end();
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
  const homepage = await (await get("/?lang=en")).text();
  assert.match(homepage, /<a href="https:\/\/example\.org\/catalog">Test bulletin<\/a>/);
  assert.ok(homepage.includes('href="/notices?lang=en"'));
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
  tables["program-funding"].length = 0;
  assert.equal((await (await get("/api/search?scholarship=true")).json()).totalExactPrograms, 0);
  tables.universities.length = 0;
  assert.deepEqual((await (await get("/api/search")).json()).exactGroups, []);
  assert.equal((await get("/universities/hust")).status, 404);
  assert.match(await (await get("/?lang=en")).text(), /No published entries yet/);
  failure = true;
  assert.equal((await get("/api/search")).status, 503);
  assert.match(await (await get("/search?lang=en")).text(), /temporarily unavailable/);
});

test("V2.1 keeps department labels distinct and requires evidence for inherited funding", async (t) => {
  const cycle = "2027-2028";
  const source = { academic_cycle: cycle, source_url: "https://example.org/rules" };
  const verified = { university_id: "U1", verification_status: "verified", source };
  const school = { ...verified, name_en: "Huazhong University of Science and Technology", city: "Wuhan" };
  const shared = {
    ...verified, academic_cycle: cycle, myanmar_eligibility: "confirmed", lifecycle_status: "open",
    program_id: null, pathway: "scholarship", scholarship_id: "A", offer_id: "award",
  };
  const departments = ["North", "South"].map((name) => ({
    ...verified, department_id: name, name_en: name + " school",
  }));
  const programs = departments.map((d, i) => ({
    ...verified, program_id: "P" + i, program_name_en: "Test program", department_id: d.department_id,
    degree_level: "Master", teaching_language: "English",
  }));
  const admissions = [shared, { ...shared, pathway: "self_funded", scholarship_id: null, offer_id: "fee" }];
  const grant = { match: "degree", offer_ids: ["award"], rule_source_urls: [source.source_url] };
  const matches = {
    scholarship: [
      { ...grant, program_id: "P0" },
      { ...grant, program_id: "P1", rule_source_urls: [] },
    ],
    self_funded: programs.map(({ program_id }) => ({
      program_id, match: "university", offer_ids: ["fee"], rule_source_urls: [source.source_url],
    })),
  };
  const api = createServer((req, res) => {
    const { pathname, searchParams } = new URL(req.url, "http://localhost");
    res.setHeader("Content-Type", "application/json");
    if (pathname === "/api/v1/universities/U1") return res.end(JSON.stringify({ ...school, departments }));
    const items = {
      "/api/v1/universities": [school], "/api/v1/programs": programs, "/api/v1/admissions": admissions,
      "/api/v1/program-funding": matches[searchParams.get("pathway")],
    }[pathname];
    if (!items) return res.writeHead(404).end();
    res.end(JSON.stringify({ items, total: items.length, offset: 0, limit: 100 }));
  });
  const port = await listen(api);
  t.after(() => api.close());
  const get = await startApp(t, "http://127.0.0.1:" + port);
  const details = await (await get("/api/universities/hust")).json();
  assert.deepEqual(details.programs.map((p) => p.department.en).sort(), ["North school", "South school"]);
  const awards = await (await get("/api/search?scholarship=true")).json();
  assert.deepEqual(awards.exactGroups[0].programs.map((p) => p.id), ["P0"]);
  assert.equal((await (await get("/api/search?selfFunded=true")).json()).totalExactPrograms, 2);
  matches.scholarship.length = 0;
  assert.equal((await (await get("/api/search?scholarship=true")).json()).totalExactPrograms, 0);
});
