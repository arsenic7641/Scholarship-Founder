import {
  cities,
  degrees,
  intakes,
  majors,
  programs,
  teachingLanguages,
  tr,
  universities,
  type IntakeId,
  type Translation,
  type University,
} from "../data/catalog";
import { isUniversityProfileId, universityProfiles, type ProfileProgram } from "../data/university-profiles";
import { categories, matchesSearch, normalizeSearch, type SearchParams } from "./catalog-links";

export type UniversityId = keyof typeof universities;
export type DegreeId = keyof typeof degrees;
export type CityId = keyof typeof cities;
export type MajorId = keyof typeof majors;
export type TeachingLanguageId = keyof typeof teachingLanguages;

const universityIds = Object.keys(universities) as UniversityId[];
const degreeOrder: DegreeId[] = ["bachelor", "master", "doctorate"];

export type CatalogProgram = Pick<
  ProfileProgram,
  "degree" | "language" | "years" | "year" | "tuition" | "source" | "department" | "admissionTrack" | "category"
> & {
  id: string;
  name: Translation;
  sample: boolean;
  intake?: IntakeId;
  curriculum?: string;
  scholarship?: boolean;
  selfFunded?: boolean;
  availableDegrees: DegreeId[];
};

export type SearchGroup = {
  id: UniversityId;
  programs: CatalogProgram[];
  universityDegrees: DegreeId[];
  totalCatalogPrograms: number;
};

export type SearchResultBundle = {
  exactGroups: SearchGroup[];
  relatedGroups: SearchGroup[];
  isMajorSearch: boolean;
  matchedClusterLabel?: Translation;
  totalExactPrograms: number;
  totalRelatedPrograms: number;
  availableUniversityIds: UniversityId[];
};

export type RawCatalogProgram = Omit<CatalogProgram, "availableDegrees">;

const rawCatalog = new Map<UniversityId, RawCatalogProgram[]>(
  universityIds.map((id) => {
    const listed = isUniversityProfileId(id) ? universityProfiles[id].programs : [];
    const official: RawCatalogProgram[] = listed.map((program, index) => ({
      ...program,
      id: `${id}-${index}`,
      name: { ...program.name, my: program.name.en },
      sample: false,
      intake: program.year === 2027 ? "2027" : undefined,
      scholarship: program.admissionTrack ? true : undefined,
    }));
    for (const program of programs.filter((entry) => entry.university === id)) {
      const name = majors[program.major];
      const existing = official.find(
        (entry) =>
          entry.name.en === name.en &&
          entry.degree === program.degree &&
          entry.language === program.language &&
          entry.year === program.admissions?.year,
      );
      if (existing) {
        existing.name = name;
        existing.curriculum = program.admissions?.curriculum;
        existing.selfFunded = program.selfFunded;
        continue;
      }
      official.push({
        ...program,
        id: String(program.id),
        name,
        sample: !program.admissions,
        intake: program.admissions?.year === 2027 ? "2027" : program.intake,
        year: program.admissions?.year ?? 0,
        source: program.admissions?.guide ?? "",
        curriculum: program.admissions?.curriculum,
      });
    }
    return [id, official] as const;
  }),
);

// Index only one data source at a time. Remote requests must never mutate preview data.
export function buildSearchIndex(rawCatalog: ReadonlyMap<UniversityId, RawCatalogProgram[]>) {
  const universityIds = [...rawCatalog.keys()];
  const universityMajorDegrees = new Map<UniversityId, Map<string, DegreeId[]>>();
  const universityDegreeSet = new Map<UniversityId, DegreeId[]>();

  const catalog = new Map<UniversityId, CatalogProgram[]>(
    universityIds.map((id) => {
      const rawList = rawCatalog.get(id) ?? [];
      const perMajor = new Map<string, Set<DegreeId>>();
      const perUniversity = new Set<DegreeId>();

      for (const program of rawList) {
        perUniversity.add(program.degree);
        const key = normalizeSearch(program.name.en);
        if (!perMajor.has(key)) perMajor.set(key, new Set());
        perMajor.get(key)!.add(program.degree);
      }

      const sortedPerMajor = new Map<string, DegreeId[]>();
      for (const [key, set] of perMajor.entries()) {
        sortedPerMajor.set(
          key,
          degreeOrder.filter((degree) => set.has(degree)),
        );
      }
      universityMajorDegrees.set(id, sortedPerMajor);
      universityDegreeSet.set(
        id,
        degreeOrder.filter((degree) => perUniversity.has(degree)),
      );

      const enriched: CatalogProgram[] = rawList.map((program) => ({
        ...program,
        availableDegrees: sortedPerMajor.get(normalizeSearch(program.name.en)) ?? [program.degree],
      }));
      return [id, enriched] as const;
    }),
  );

  return { universityIds, universityMajorDegrees, universityDegreeSet, catalog };
}

export type SearchIndex = ReturnType<typeof buildSearchIndex>;
export const previewIndex = buildSearchIndex(rawCatalog);

export function getUniversityDegrees(id: UniversityId): DegreeId[] {
  return previewIndex.universityDegreeSet.get(id) ?? [];
}

export function getUniversityProgramCount(id: UniversityId): number {
  return (previewIndex.catalog.get(id) ?? []).length;
}

export type UniversityCardMeta = {
  programCount: number;
  degrees: DegreeId[];
  hasEnglish: boolean;
  hasChinese: boolean;
  hasVerified2027: boolean;
  hasScholarship: boolean;
  hasSelfFunded: boolean;
};

export function getUniversityCardMeta(id: UniversityId, index = previewIndex): UniversityCardMeta {
  const entries = index.catalog.get(id) ?? [];
  return {
    programCount: entries.length,
    degrees: index.universityDegreeSet.get(id) ?? [],
    hasEnglish: entries.some((program) => program.language === "english"),
    hasChinese: entries.some((program) => program.language === "chinese"),
    hasVerified2027: entries.some((program) => !program.sample && program.year === 2027),
    hasScholarship: entries.some((program) => Boolean(program.scholarship)),
    hasSelfFunded: entries.some((program) => Boolean(program.selfFunded)),
  };
}

export function getCityUniversityCount(city: CityId, index = previewIndex): number {
  return index.universityIds.filter((id) => universities[id].city === city).length;
}

export function getMajorDegreesAtUniversity(id: UniversityId, majorNameEn: string): DegreeId[] {
  return previewIndex.universityMajorDegrees.get(id)?.get(normalizeSearch(majorNameEn)) ?? [];
}

const degreeAliases: Record<DegreeId, string[]> = {
  bachelor: ["bachelor", "bachelors", "undergraduate", "本科生", "ဘွဲ့ကြို"],
  master: ["master", "masters", "postgraduate", "graduate", "硕士生", "မဟာဘွဲ့"],
  doctorate: ["phd", "ph d", "doctoral", "doctorate", "博士生", "ပါရဂူဘွဲ့"],
};

type MajorCluster = {
  id: string;
  label: Translation;
  majorKeys: MajorId[];
  keywords: string[];
};

const majorClusters: MajorCluster[] = [
  {
    id: "computing_it",
    label: tr("ကွန်ပျူတာနှင့် သတင်းအချက်အလက်နည်းပညာ", "Computing, Software & AI", "计算机、软件与人工智能"),
    majorKeys: ["computing", "software", "ai"],
    keywords: [
      "computer", "computing", "software", "artificial intelligence", "data science", "big data",
      "information", "cyber", "automation", "electronic", "telecommunication", "network",
      "ကွန်ပျူတာ", "ဆော့ဖ်ဝဲ", "ဉာဏ်ရည်တု", "计算机", "软件", "人工智能", "数据", "电子", "自动化",
    ],
  },
  {
    id: "business_econ",
    label: tr("စီးပွားရေး၊ ဘဏ္ဍာရေးနှင့် စီမံခန့်ခွဲမှု", "Business, Economics & Management", "商科、经济与管理"),
    majorKeys: ["business", "economics"],
    keywords: [
      "business", "administration", "management", "economics", "economy", "finance", "accounting",
      "trade", "marketing", "supply chain", "tourism", "public finance", "commerce",
      "စီးပွားရေး", "工商", "经济", "金融", "会计", "贸易", "管理", "财政", "市场营销",
    ],
  },
  {
    id: "engineering_arch",
    label: tr("အင်ဂျင်နီယာနှင့် ဗိသုကာနယ်ပယ်", "Engineering & Architecture", "工程与建筑"),
    majorKeys: ["engineering", "architecture"],
    keywords: [
      "engineering", "civil", "mechanical", "electrical", "manufacturing", "industrial",
      "environmental", "architecture", "urban planning", "landscape", "construction",
      "hydropower", "traffic", "material", "energy", "geospatial", "smart construction",
      "အင်ဂျင်နီယာ", "ဗိသုကာ", "工程", "建筑", "机械", "土木", "电气", "城乡规划", "风景园林",
    ],
  },
  {
    id: "chinese_humanities",
    label: tr("ဘာသာစကားနှင့် လူမှုရေးပညာ", "Languages & Humanities", "语言与人文学科"),
    majorKeys: ["chinese"],
    keywords: [
      "chinese", "language", "literature", "translation", "interpreting", "english",
      "japanese", "german", "french", "communication", "journalism", "linguistics", "education",
      "တရုတ်ဘာသာ", "汉语", "中文", "翻译", "语言", "传播", "教育",
    ],
  },
  {
    id: "medicine_life",
    label: tr("ဆေးပညာနှင့် ဇီဝသိပ္ပံ", "Medicine & Life Sciences", "医学与生命科学"),
    majorKeys: ["medicine"],
    keywords: [
      "medicine", "clinical", "medical", "pharmacy", "nursing", "stomatology", "public health",
      "biomedical", "bioinformatics", "biotechnology", "biological", "biopharmaceutical", "forensic",
      "ဆေး", "医学", "药学", "护理", "口腔", "公共卫生", "生物",
    ],
  },
  {
    id: "law_politics",
    label: tr("ဥပဒေနှင့် နိုင်ငံတကာဆက်ဆံရေး", "Law & International Affairs", "法学与国际关系"),
    majorKeys: ["law"],
    keywords: [
      "law", "legal", "jurisprudence", "politics", "international relations", "diplomacy",
      "public administration", "criminal", "constitutional",
      "ဥပဒေ", "法学", "国际法", "政治", "国际关系", "法律",
    ],
  },
];

function findMatchingClusters(majorKey: string, query: string): MajorCluster[] {
  const matched = new Set<MajorCluster>();
  for (const cluster of majorClusters) {
    if (majorKey && cluster.majorKeys.includes(majorKey as MajorId)) {
      matched.add(cluster);
      continue;
    }
    if (
      query &&
      cluster.keywords.some((keyword) => {
        const normalizedKeyword = normalizeSearch(keyword);
        return query.includes(normalizedKeyword) || normalizedKeyword.includes(query);
      })
    ) {
      matched.add(cluster);
    }
  }
  return [...matched];
}

function programMatchesCluster(program: CatalogProgram, clusters: MajorCluster[]): boolean {
  const names = Object.values(program.name).map(normalizeSearch);
  return clusters.some((cluster) =>
    cluster.keywords.some((keyword) => {
      const normalizedKeyword = normalizeSearch(keyword);
      return names.some((name) => name.includes(normalizedKeyword));
    }),
  );
}

function programMatchesStructuredFilters(program: CatalogProgram, params: SearchParams): boolean {
  if (params.scholarship === "true" && !program.scholarship) return false;
  if (params.selfFunded === "true" && !program.selfFunded) return false;
  if (params.degree && program.degree !== params.degree) return false;
  if (params.language && program.language !== params.language) return false;
  if (params.years && program.years !== Number(params.years)) return false;
  if (params.tuition && (program.tuition === undefined || program.tuition > Number(params.tuition))) return false;
  if (params.intake && Object.hasOwn(intakes, String(params.intake))) {
    if (program.intake !== params.intake) return false;
  }
  return true;
}

function programMatchesExactMajor(program: CatalogProgram, selectedMajor: Translation | undefined, query: string): boolean {
  const officialName = normalizeSearch(program.name.en);
  const matchingCatalogMajors = Object.values(majors).filter((name) =>
    officialName.includes(normalizeSearch(name.en)),
  );
  const candidateNames = [
    ...Object.values(program.name),
    ...matchingCatalogMajors.flatMap((name) => Object.values(name)),
  ];

  if (selectedMajor) {
    const selectedEn = normalizeSearch(selectedMajor.en);
    const selectedZh = normalizeSearch(selectedMajor.zh);
    const exactMatch =
      officialName === selectedEn ||
      officialName.includes(selectedEn) ||
      normalizeSearch(program.name.zh).includes(selectedZh);
    if (!exactMatch) return false;
  }

  if (query) {
    return matchesSearch(candidateNames, query);
  }

  return Boolean(selectedMajor);
}

export function searchCatalogDetailed(params: SearchParams, index = previewIndex): SearchResultBundle {
  const { catalog, universityIds, universityDegreeSet } = index;
  const query = normalizeSearch(typeof params.q === "string" ? params.q : "");
  const category = categories.find((key) => params.by === key);
  const matchingCities = Object.entries(cities)
    .filter(([, name]) => matchesSearch(Object.values(name), query))
    .map(([id]) => id);
  const citySearch =
    category === "city" || (!category && !params.major && Boolean(query) && matchingCities.length > 0);
  const hasFunding = params.scholarship === "true" || params.selfFunded === "true";
  const majorKey = typeof params.major === "string" ? params.major : "";
  const selectedMajor = Object.hasOwn(majors, majorKey) ? majors[majorKey as MajorId] : undefined;

  const hasProgramConstraints =
    hasFunding ||
    Boolean(params.degree || params.language || selectedMajor || params.years || params.tuition || params.intake);

  const selectedCity = typeof params.city === "string" && Object.hasOwn(cities, params.city) ? (params.city as CityId) : undefined;
  const availableUniversityIds = selectedCity
    ? universityIds.filter((id) => universities[id].city === selectedCity)
    : universityIds;

  const directory = !category && !query && !selectedCity && !params.university && !hasProgramConstraints;

  // Determine whether this is a major-oriented search so we can split exact vs related majors
  const queryMatchesAnySchool =
    Boolean(query) &&
    universityIds.some((id) => {
      const university: University = universities[id];
      return matchesSearch([id, university.acronym ?? "", ...Object.values(university.name)], query);
    });
  const queryMatchesAnyDegree =
    Boolean(query) &&
    (Object.keys(degrees) as DegreeId[]).some((deg) =>
      matchesSearch([...Object.values(degrees[deg]), ...degreeAliases[deg]], query),
    );
  const matchedClusters = findMatchingClusters(majorKey, query);
  const isMajorSearch =
    Boolean(selectedMajor) ||
    category === "major" ||
    (!category && Boolean(query) && !citySearch && !queryMatchesAnySchool && !queryMatchesAnyDegree && matchedClusters.length > 0);

  const exactGroups: SearchGroup[] = [];
  const relatedGroups: SearchGroup[] = [];

  for (const id of universityIds) {
    const university: University = universities[id];
    const schoolNames = [id, university.acronym ?? "", ...Object.values(university.name)];
    const schoolMatches = Boolean(query) && matchesSearch(schoolNames, query);

    if (selectedCity && selectedCity !== university.city) continue;
    if (params.university && params.university !== id) continue;
    if (citySearch && query && !selectedCity && !matchingCities.includes(university.city)) continue;
    if (category === "university" && query && !schoolMatches) continue;

    const allPrograms = catalog.get(id) ?? [];
    const universityDegrees = universityDegreeSet.get(id) ?? [];
    const exactSchool = !category && Boolean(query) && schoolNames.some((name) => normalizeSearch(name) === query);
    const schoolDirectory = (citySearch || exactSchool || directory || (Boolean(selectedCity) && !query)) && !hasProgramConstraints && !isMajorSearch;

    if (schoolDirectory) {
      const schoolMatchesSearch =
        citySearch || directory || Boolean(selectedCity) || category === "university" || (!category && schoolMatches);
      if (schoolMatchesSearch) {
        exactGroups.push({
          id,
          programs: [],
          universityDegrees,
          totalCatalogPrograms: allPrograms.length,
        });
      }
      continue;
    }

    const structuredFiltered = allPrograms.filter((program) => programMatchesStructuredFilters(program, params));

    const exactPrograms = structuredFiltered.filter((program) => {
      if (selectedMajor) {
        return programMatchesExactMajor(program, selectedMajor, category === "major" ? query : "");
      }
      if (citySearch || category === "university" || !query) return true;
      const majorMatch = programMatchesExactMajor(program, undefined, query);
      const degreeMatch = matchesSearch(
        [...Object.values(degrees[program.degree]), ...degreeAliases[program.degree]],
        query,
      );
      if (category === "degree") return degreeMatch;
      if (category === "major") return majorMatch;
      return majorMatch || degreeMatch || (schoolMatches && hasProgramConstraints);
    });

    const exactProgramIds = new Set(exactPrograms.map((program) => program.id));

    const schoolMatchesSearch =
      citySearch || directory || Boolean(selectedCity) || category === "university" || (!category && schoolMatches);

    if (exactPrograms.length > 0 || (schoolMatchesSearch && !hasProgramConstraints && !isMajorSearch)) {
      exactGroups.push({
        id,
        programs: exactPrograms,
        universityDegrees,
        totalCatalogPrograms: allPrograms.length,
      });
    }

    // Collect related majors separately when doing a major search
    if (isMajorSearch && matchedClusters.length > 0) {
      const relatedPrograms = structuredFiltered.filter(
        (program) => !exactProgramIds.has(program.id) && programMatchesCluster(program, matchedClusters),
      );
      if (relatedPrograms.length > 0) {
        relatedGroups.push({
          id,
          programs: relatedPrograms,
          universityDegrees,
          totalCatalogPrograms: allPrograms.length,
        });
      }
    }
  }

  return {
    exactGroups,
    relatedGroups,
    isMajorSearch,
    matchedClusterLabel: matchedClusters[0]?.label,
    totalExactPrograms: exactGroups.reduce((sum, group) => sum + group.programs.length, 0),
    totalRelatedPrograms: relatedGroups.reduce((sum, group) => sum + group.programs.length, 0),
    availableUniversityIds,
  };
}

export function searchCatalog(params: SearchParams) {
  return searchCatalogDetailed(params).exactGroups;
}
