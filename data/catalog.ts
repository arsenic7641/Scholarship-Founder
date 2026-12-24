export type Language = "my" | "en" | "zh";
export type Translation = Record<Language, string>;

export const tr = (my: string, en: string, zh: string): Translation => ({ my, en, zh });

export const cities = {
  beijing: tr("Beijing", "Beijing", "北京"),
  shanghai: tr("Shanghai", "Shanghai", "上海"),
  hangzhou: tr("Hangzhou", "Hangzhou", "杭州"),
  wuhan: tr("Wuhan", "Wuhan", "武汉"),
  kunming: tr("Kunming", "Kunming", "昆明"),
};

export const cityRegions: Record<keyof typeof cities, Translation> = {
  beijing: tr("Beijing, North China", "Beijing, North China", "北京 · 华北"),
  shanghai: tr("Shanghai, East China", "Shanghai, East China", "上海 · 华东"),
  hangzhou: tr("Hangzhou, Zhejiang", "Hangzhou, Zhejiang", "浙江 · 杭州"),
  wuhan: tr("Wuhan, Hubei", "Wuhan, Hubei", "湖北 · 武汉"),
  kunming: tr("Kunming, Yunnan", "Kunming, Yunnan", "云南 · 昆明"),
};

export type UniversityTier = "985" | "211" | "double-first-class";

export type University = {
  name: Translation;
  city: keyof typeof cities;
  acronym?: string;
  website?: string;
  admissions?: string;
  description?: Translation;
  tiers?: readonly UniversityTier[];
  emblem?: string;
  cropWordmark?: boolean;
};

export const universities = {
  hust: {
    name: tr("Huazhong University of Science and Technology", "Huazhong University of Science and Technology", "华中科技大学"),
    city: "wuhan",
    acronym: "HUST",
    website: "https://www.hust.edu.cn/",
    description: tr("Wuhan, Hubei", "Wuhan, Hubei", "湖北省武汉市"),
    tiers: ["985", "211", "double-first-class"] as const,
    emblem: "/universities/hust-official-color.png",
    cropWordmark: true,
  },
  whu: {
    name: tr("Wuhan University", "Wuhan University", "武汉大学"),
    city: "wuhan",
    acronym: "WHU",
    website: "https://www.whu.edu.cn/",
    description: tr("Wuhan, Hubei", "Wuhan, Hubei", "湖北省武汉市"),
    tiers: ["985", "211", "double-first-class"] as const,
    emblem: "/universities/whu-official-emblem.png",
  },
  tsinghua: {
    name: tr("Tsinghua University", "Tsinghua University", "清华大学"),
    city: "beijing",
    acronym: "THU",
    website: "https://www.tsinghua.edu.cn/en/",
    tiers: ["985", "211", "double-first-class"] as const,
    emblem: "/universities/tsinghua-emblem.svg",
  },
  fudan: {
    name: tr("Fudan University", "Fudan University", "复旦大学"),
    city: "shanghai",
    acronym: "FDU",
    website: "https://www.fudan.edu.cn/en/",
    tiers: ["985", "211", "double-first-class"] as const,
    emblem: "/universities/fudan-emblem.svg",
  },
  zhejiang: {
    name: tr("Zhejiang University", "Zhejiang University", "浙江大学"),
    city: "hangzhou",
    acronym: "ZJU",
    website: "https://www.zju.edu.cn/english/",
    tiers: ["985", "211", "double-first-class"] as const,
    emblem: "/universities/zhejiang-emblem.svg",
  },
  yunnan: {
    name: tr("Yunnan University", "Yunnan University", "云南大学"),
    city: "kunming",
    acronym: "YNU",
    website: "https://english.ynu.edu.cn/",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/yunnan-emblem.svg",
  },
  whut: {
    name: tr("Wuhan University of Technology", "Wuhan University of Technology", "武汉理工大学"),
    city: "wuhan",
    acronym: "WHUT",
    website: "https://english.whut.edu.cn/",
    admissions: "https://ai.whut.edu.cn/english/edu/int/202506/t20250613_1332965.shtml",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/whut-emblem.png",
  },
  cug: {
    name: tr("China University of Geosciences (Wuhan)", "China University of Geosciences (Wuhan)", "中国地质大学（武汉）"),
    city: "wuhan",
    acronym: "CUG",
    website: "https://en.cug.edu.cn/",
    admissions: "https://eniec.cug.edu.cn/admissions/CUG_Catalogue_of_Academic_Programs_for_Internation.htm",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/cug-emblem.png",
  },
  ccnu: {
    name: tr("Central China Normal University", "Central China Normal University", "华中师范大学"),
    city: "wuhan",
    acronym: "CCNU",
    website: "https://english.ccnu.edu.cn/",
    admissions: "https://is.ccnu.edu.cn/",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/ccnu-emblem.svg",
  },
  hzau: {
    name: tr("Huazhong Agricultural University", "Huazhong Agricultural University", "华中农业大学"),
    city: "wuhan",
    acronym: "HZAU",
    website: "https://en.hzau.edu.cn/",
    admissions: "https://ic.hzau.edu.cn/ADMISSIONS1/APPLICATION/How_to_Apply.htm",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/hzau-emblem.svg",
  },
  zuel: {
    name: tr("Zhongnan University of Economics and Law", "Zhongnan University of Economics and Law", "中南财经政法大学"),
    city: "wuhan",
    acronym: "ZUEL",
    website: "https://english.zuel.edu.cn/",
    admissions: "https://ies-en.zuel.edu.cn/_upload/article/files/60/9a/bed9fbd847c2beaac75e47e36b8a/c651031b-ff65-4d29-b005-fb10935f9070.pdf",
    tiers: ["211", "double-first-class"] as const,
    emblem: "/universities/zuel-emblem.gif",
  },
  wtu: {
    name: tr("Wuhan Textile University", "Wuhan Textile University", "武汉纺织大学"),
    city: "wuhan",
    acronym: "WTU",
    website: "https://english.wtu.edu.cn/",
    admissions: "https://iec.wtu.edu.cn/info/1171/7031.htm",
    emblem: "/universities/wtu-emblem.svg",
  },
  wit: {
    name: tr("Wuhan Institute of Technology", "Wuhan Institute of Technology", "武汉工程大学"),
    city: "wuhan",
    acronym: "WIT",
    website: "https://www.wit.edu.cn/",
    admissions: "https://gjxy.wit.edu.cn/",
    emblem: "/universities/wit-emblem.png",
  },
  hubu: {
    name: tr("Hubei University", "Hubei University", "湖北大学"),
    city: "wuhan",
    acronym: "HUBU",
    website: "https://www.hubu.edu.cn/",
    admissions: "https://xxgk.hubu.edu.cn/info/1195/5842.htm",
    emblem: "/universities/hubu-emblem.png",
  },
} as const satisfies Record<string, University>;

export const majors = {
  software: tr("ဆော့ဖ်ဝဲအင်ဂျင်နီယာ", "Software Engineering", "软件工程"),
  computing: tr("ကွန်ပျူတာသိပ္ပံ", "Computer Science", "计算机科学"),
  ai: tr("ဉာဏ်ရည်တုနည်းပညာ", "Artificial Intelligence", "人工智能"),
  business: tr("စီးပွားရေးစီမံခန့်ခွဲမှု", "Business Administration", "工商管理"),
  economics: tr("စီးပွားရေးပညာ", "Economics", "经济学"),
  chinese: tr("တရုတ်ဘာသာ", "Chinese Language", "汉语言"),
  engineering: tr("အင်ဂျင်နီယာ", "Engineering", "工程学"),
  medicine: tr("ဆေးပညာ", "Clinical Medicine", "临床医学"),
  law: tr("ဥပဒေပညာ", "Law", "法学"),
  architecture: tr("ဗိသုကာပညာ", "Architecture", "建筑学"),
};

export const degrees = {
  bachelor: tr("ဘွဲ့ကြို", "Bachelor’s", "本科"),
  master: tr("မဟာဘွဲ့", "Master’s", "硕士"),
  doctorate: tr("ပါရဂူဘွဲ့", "Doctorate", "博士"),
};

export const teachingLanguages = {
  english: tr("အင်္ဂလိပ်", "English", "英语"),
  chinese: tr("တရုတ်", "Chinese", "中文"),
};

export const intakes = {
  "2027": tr("၂၀၂၇ ဝင်ခွင့်", "2027 Intake", "2027 级"),
  "2026-fall": tr("၂၀၂၆ ဆောင်းဦး (နမူနာ)", "Fall 2026 (Sample)", "2026 秋季（示例）"),
  "2027-spring": tr("၂၀၂၇ နွေဦး (နမူနာ)", "Spring 2027 (Sample)", "2027 春季（示例）"),
};
export type IntakeId = keyof typeof intakes;

// Records without an admissions source are sample programs.
type Program = {
  id: number;
  university: keyof typeof universities;
  major: keyof typeof majors;
  degree: keyof typeof degrees;
  language: keyof typeof teachingLanguages;
  scholarship?: boolean;
  selfFunded: boolean;
  years: number;
  tuition: number;
  intake?: IntakeId;
  admissions?: { year: number; guide: string; curriculum: string };
};

export const programs: Program[] = [
  { id: 1, university: "tsinghua", major: "computing", degree: "bachelor", language: "english", scholarship: true, selfFunded: true, years: 4, tuition: 30000, intake: "2026-fall" },
  { id: 2, university: "tsinghua", major: "engineering", degree: "master", language: "chinese", scholarship: true, selfFunded: false, years: 3, tuition: 35000, intake: "2026-fall" },
  { id: 3, university: "fudan", major: "business", degree: "master", language: "english", scholarship: false, selfFunded: true, years: 2, tuition: 45000, intake: "2026-fall" },
  { id: 4, university: "fudan", major: "chinese", degree: "bachelor", language: "chinese", scholarship: true, selfFunded: true, years: 4, tuition: 24000, intake: "2027-spring" },
  { id: 5, university: "zhejiang", major: "computing", degree: "master", language: "english", scholarship: true, selfFunded: true, years: 2, tuition: 32000, intake: "2026-fall" },
  { id: 6, university: "zhejiang", major: "engineering", degree: "doctorate", language: "chinese", scholarship: true, selfFunded: false, years: 4, tuition: 39000, intake: "2026-fall" },
  { id: 7, university: "yunnan", major: "chinese", degree: "bachelor", language: "chinese", scholarship: false, selfFunded: true, years: 4, tuition: 16000, intake: "2027-spring" },
  { id: 8, university: "yunnan", major: "business", degree: "bachelor", language: "chinese", scholarship: true, selfFunded: true, years: 4, tuition: 19000, intake: "2026-fall" },
  { id: 9, university: "yunnan", major: "computing", degree: "bachelor", language: "english", scholarship: false, selfFunded: true, years: 4, tuition: 20000, intake: "2026-fall" },
  {
    id: 10,
    university: "hust",
    major: "software",
    degree: "bachelor",
    language: "english",
    selfFunded: true,
    years: 4,
    tuition: 30000,
    admissions: {
      year: 2027,
      guide: "https://iso.hust.edu.cn/info/1194/5144.htm",
      curriculum: "https://iso.hust.edu.cn/UndergraduateSoftwareEngineering.pdf",
    },
  },
];
export type { Program };
