import { tr, type Translation } from "./catalog";
import type { ProfileProgram } from "./university-profiles";

type Major = [english: string, chinese: string];

function programs(
  source: string,
  degree: ProfileProgram["degree"],
  language: ProfileProgram["language"],
  majors: Major[],
  admissionTrack?: Translation,
): ProfileProgram[] {
  return majors.map(([en, zh]) => ({
    name: { en, zh },
    degree,
    language,
    year: 2027,
    source,
    admissionTrack,
  }));
}

export const zuelGuide = "https://ies-en.zuel.edu.cn/_upload/article/files/60/9a/bed9fbd847c2beaac75e47e36b8a/c651031b-ff65-4d29-b005-fb10935f9070.pdf";

// The English titles and teaching languages follow the six degree tables in the 2027 guide.
export const zuelPrograms = [
  ...programs(zuelGuide, "bachelor", "chinese", [
    ["International Politics", "国际政治"],
    ["Economics", "经济学"],
    ["International Business", "国际商务"],
    ["International Economy and Trade", "国际经济与贸易"],
    ["Law", "法学"],
    ["Chinese Language and Literature", "汉语言文学"],
    ["Tourism Management", "旅游管理"],
    ["Business Administration", "工商管理"],
    ["Marketing", "市场营销"],
    ["Accounting", "会计学"],
    ["Public Finance", "财政学"],
  ]),
  ...programs(zuelGuide, "bachelor", "english", [
    ["Business Administration", "工商管理"],
    ["International Law", "国际法"],
    ["International Economy and Trade", "国际经济与贸易"],
    ["Artificial Intelligence", "人工智能"],
    ["Engineering Management", "工程管理"],
  ]),
  ...programs(zuelGuide, "master", "chinese", [
    ["International Relations", "国际关系"],
    ["World Economy", "世界经济"],
    ["Public Finance", "财政学"],
    ["Constitutional Law and Administrative Law", "宪法学与行政法学"],
    ["Civil Law", "民商法学"],
    ["Economical Law", "经济法学"],
    ["Criminal Jurisprudence", "刑法学"],
    ["International Law", "国际法"],
    ["Linguistics and Applied Linguistics", "语言学及应用语言学"],
    ["International Chinese Language Education", "国际中文教育"],
    ["Finance", "金融学"],
    ["International Business", "国际商务"],
    ["Regional Economics", "区域经济学"],
    ["Administrative Management", "行政管理"],
    ["Land Resource Management", "土地资源管理"],
    ["Public Organization and Human Resource Management", "公共组织与人力资源管理"],
    ["Public Policy", "公共政策"],
    ["Social Security", "社会保障"],
    ["Master of Public Administration", "公共管理硕士"],
  ]),
  ...programs(zuelGuide, "master", "english", [
    ["Finance", "金融学"],
    ["Chinese Law", "中国法"],
    ["Environmental and Resources Protection Law", "环境与资源保护法学"],
    ["Law", "法学"],
    ["International Law", "国际法"],
    ["Management Science and Engineering", "管理科学与工程"],
    ["Computer Science and Technology", "计算机科学与技术"],
    ["Intellectual Property Law", "知识产权法"],
    ["Business Administration", "工商管理"],
    ["International Business", "国际商务"],
    ["Master of Public Administration", "公共管理硕士"],
  ]),
  ...programs(zuelGuide, "doctorate", "chinese", [
    ["Public Finance", "财政学"],
    ["Civil Law", "民商法学"],
    ["Criminal Jurisprudence", "刑法学"],
    ["International Law", "国际法"],
    ["Finance", "金融学"],
    ["International Trade", "国际贸易学"],
    ["Administrative Management", "行政管理"],
    ["Land Resource Management", "土地资源管理"],
    ["Public Policy", "公共政策"],
  ]),
  ...programs(zuelGuide, "doctorate", "english", [
    ["Public Finance", "财政学"],
    ["World Economy", "世界经济"],
    ["Finance", "金融学"],
    ["Legal History", "法律史"],
    ["Environmental and Resources Protection Law", "环境与资源保护法学"],
    ["International Law", "国际法"],
    ["Enterprise Management", "企业管理"],
    ["International Trade", "国际贸易学"],
    ["Regional Economics", "区域经济学"],
    ["Accounting", "会计学"],
  ]),
];

export const wtuGuide = "https://iec.wtu.edu.cn/info/1171/7031.htm";
const wtuTrack = tr("တရုတ်အစိုးရ ပညာသင်ဆု · ဘွဲ့လွန်နှင့် ပိုးလမ်းမ", "Chinese Government Scholarship · High-Level Postgraduate and Silk Road", "中国政府奖学金 · 高水平研究生与丝绸之路");
export const wtuPrograms = [
  ...programs(wtuGuide, "master", "english", [
    ["Materials and Chemical Engineering (Textile Engineering)", "材料与化工（纺织工程）"],
  ], wtuTrack),
  ...programs(wtuGuide, "doctorate", "english", [
    ["Textile Science and Engineering", "纺织科学与工程"],
  ], wtuTrack),
];

export const cugScholarshipGuide = "https://eniec.cug.edu.cn/Scholarships/Chinese_Government_Scholarships/High_Level_Postgraduate_Program.htm";
const postgraduateScholarship = tr("တရုတ်အစိုးရ ဘွဲ့လွန်ပညာသင်ဆု", "Chinese Government Scholarship · High-Level Postgraduate", "中国政府奖学金 · 高水平研究生");
const cugEnglishMasters = programs(cugScholarshipGuide, "master", "english", [
  ["Geology", "地质学"],
  ["Geological Resources and Geological Engineering (Mineral Resource Prospecting and Exploration)", "地质资源与地质工程（矿产普查与勘探）"],
  ["Geological Resources and Geological Engineering (Geological Engineering)", "地质资源与地质工程（地质工程）"],
  ["Environmental Science and Engineering", "环境科学与工程"],
  ["Groundwater Science and Engineering", "地下水科学与工程"],
  ["Petroleum and Natural Gas Engineering", "石油与天然气工程"],
  ["Computer Science and Technology", "计算机科学与技术"],
  ["Control Science and Engineering", "控制科学与工程"],
  ["Geospatial Science and Technology", "地球空间科学与技术"],
  ["Materials Science and Engineering", "材料科学与工程"],
  ["Business Administration", "工商管理"],
  ["Applied Economics", "应用经济学"],
  ["Public Administration", "公共管理"],
], postgraduateScholarship);

const hzauGuide = "https://ic.hzau.edu.cn/info/1072/2860.htm";
const hzauDirectory = "https://ic.hzau.edu.cn/ADMISSIONS1/PROGRAMS__SUPERVISORS1.htm";

// The international graduate directory lists each major under its college.
// Its language key says that unmarked majors are available in both Chinese and English.
const hzauMajors: [ProfileProgram["degree"], string, [string, string, "chinese"?][]][] = [
  ["master", "1112/2050", [
    ["Sociology", "社会学"],
  ]],
  ["master", "1112/2060", [
    ["Aquaculture", "水产养殖"],
  ]],
  ["master", "1112/2070", [
    ["Bioinformatics", "生物信息学"],
    ["Computer software and theory", "计算机软件与理论"],
    ["Computer application technology", "计算机应用技术"],
  ]],
  ["master", "1112/2080", [
    ["Animal Genetics, Breeding and Reproduction Science", "动物遗传育种与繁殖"],
    ["Feed Safety", "饲料安全"],
    ["Animal Nutrition and Feed Science", "动物营养与饲料科学"],
    ["Basic Veterinary Science", "基础兽医学"],
    ["Molecular Biology and Genetic Engineering of Parasites", "寄生虫分子生物学与基因工程"],
    ["Clinical Veterinary Medicine", "临床兽医学"],
    ["Veterinary Public Health and Food Safety", "兽医公共卫生与食品安全"],
  ]],
  ["master", "1112/2090", [
    ["Food Science and Engineering", "食品科学与工程"],
  ]],
  ["master", "1112/2100", [
    ["Agricultural Mechanization Engineering", "农业机械化工程"],
    ["Agricultural Biological Environment and Energy Engineering", "农业生物环境与能源工程"],
    ["Agricultural Electrification and Automation", "农业电气化与自动化"],
    ["Modern Agricultural Equipment Engineering", "现代农业装备工程"],
    ["Technology and Equipment for Intelligent Agriculture", "智慧农业技术与装备"],
  ]],
  ["master", "1112/2110", [
    ["Soil Science", "土壤学"],
    ["Plant Nutrition", "植物营养学"],
    ["Resources and Environmental Information Engineering", "资源环境信息工程"],
  ]],
  ["master", "1112/2130", [
    ["Pomology", "果树学"],
    ["Ornamental Horticulture", "观赏园艺"],
    ["Olericulture", "蔬菜学"],
  ]],
  ["master", "1112/2140", [
    ["Crop Cultivation and Farming System", "作物栽培与耕作学"],
    ["Crop Genetics and Breeding", "作物遗传育种"],
    ["Smart Agriculture", "智慧农业"],
    ["Pharmaceutical Botany", "药用植物学"],
    ["Plant Pathology", "植物病理学"],
    ["Agricultural Entomology and Pest Control", "农业昆虫与害虫防治"],
  ]],
  ["doctorate", "1113/2150", [
    ["Pomology", "果树学"],
    ["Olericulture", "蔬菜学"],
    ["Tea Science", "茶学"],
    ["Ornamental Horticulture", "观赏园艺学"],
  ]],
  ["doctorate", "1113/2160", [
    ["Cell Biology", "细胞生物学"],
    ["Microbiology", "微生物学"],
    ["Biochemistry and Molecular Biology", "生物化学与分子生物学"],
    ["Genetics", "遗传学"],
  ]],
  ["doctorate", "1113/2170", [
    ["Bioinformatics", "生物信息学"],
  ]],
  ["doctorate", "1113/2180", [
    ["Food Science", "食品科学"],
    ["Aquatic Product Processing and Storage Engineering", "水产品加工及贮藏工程"],
    ["Food Nutrition and Safety", "食品营养与安全"],
    ["Food Synthetic Biology", "食品合成生物学"],
    ["Processing and Storage of Agricultural Products", "农产品加工及贮藏工程"],
  ]],
  ["doctorate", "1113/2190", [
    ["Animal Genetics, Breeding and Reproduction", "动物遗传育种与繁殖"],
    ["Animal Nutrition and Feed Science", "动物营养与饲料科学"],
    ["Basic Veterinary Medicine", "基础兽医学"],
    ["Preventive Veterinary Medicine", "预防兽医学"],
    ["Clinical Veterinary Medicine", "临床兽医学"],
  ]],
  ["doctorate", "1113/2200", [
    ["Agricultural Mechanization Engineering", "农业机械化工程", "chinese"],
    ["Modern Agricultural Equipment Engineering", "现代农业装备工程"],
    ["Agricultural Biological Environment and Energy Engineering", "农业生物环境与能源工程"],
    ["Agricultural Electrification and Automation", "农业电气化与自动化"],
  ]],
  ["doctorate", "1113/2210", [
    ["Soil Science", "土壤学"],
    ["Plant Nutrition", "植物营养学"],
  ]],
  ["doctorate", "1113/2220", [
    ["Crop Cultivation and Farming System", "作物栽培学与耕作学"],
    ["Plant Genetics and Breeding", "作物遗传育种"],
    ["Smart Agriculture", "智慧农业"],
    ["Pharmaceutical Botany", "药用植物学"],
    ["Plant Pathology", "植物病理学"],
    ["Agricultural Entomology and Pest Control", "农业昆虫与害虫防治"],
  ]],
  ["doctorate", "1113/2230", [
    ["Aquaculture", "水产养殖"],
    ["Fishery Resources", "渔业资源"],
  ]],
  ["doctorate", "1113/2240", [
    ["Agricultural Economic Management", "农业经济管理"],
    ["Agricultural Trade and Finance", "农业贸易与金融"],
    ["Small and Medium Enterprise Management", "中小企业管理"],
  ]],
];

const hzauPrograms = hzauMajors.flatMap(([degree, page, majors]) => {
  const source = `https://ic.hzau.edu.cn/info/${page}.htm`;
  return [
    ...programs(source, degree, "chinese", majors.map(([en, zh]) => [en, zh]), postgraduateScholarship),
    ...programs(source, degree, "english", majors.filter(([, , language]) => !language).map(([en, zh]) => [en, zh]), postgraduateScholarship),
  ];
});

const cugCatalog = "https://eniec.cug.edu.cn/admissions/CUG_Catalogue_of_Academic_Programs_for_Internation.htm";
export const ccnuCatalog = "https://dge.ccnu.edu.cn/info/1381/32381.htm";
export const ccnuGuide = "https://dge.ccnu.edu.cn/info/1381/32451.htm";
const hubuGuide = "https://mp.weixin.qq.com/s?__biz=MzU5NjgwOTYzNg==&mid=2247506332&idx=1&sn=bb8bc6e7ddfa7b0846c850e44eee2d86";

export const wuhanProfiles = {
  zuel: {
    catalog: zuelGuide,
    programs: zuelPrograms,
  },
  wtu: {
    catalog: wtuGuide,
    programs: wtuPrograms,
    coverage: tr(
      "၂၀၂၇ တရုတ်အစိုးရပညာသင်ဆု ကြေညာချက်မှာ ဖော်ပြထားတဲ့ အင်္ဂလိပ်ဘာသာသင် ဘွဲ့လွန်မေဂျာများ။",
      "English-taught graduate majors in the university’s 2027 Chinese Government Scholarship notice.",
      "学校 2027 年中国政府奖学金简章公布的英文授课研究生专业。",
    ),
  },
  cug: {
    catalog: cugCatalog,
    links: [{ href: cugScholarshipGuide, label: tr("ဘွဲ့လွန်ပညာသင်ဆု လမ်းညွှန်", "Graduate scholarship guide", "研究生奖学金简章") }],
    programs: cugEnglishMasters,
    coverage: tr(
      "၂၀၂၇ ဘွဲ့လွန်ပညာသင်ဆု ကြေညာချက်မှာ ဖော်ပြထားတဲ့ အင်္ဂလိပ်ဘာသာသင် မဟာဘွဲ့မေဂျာများ။ စာရင်းအပြည့်အစုံကို ကျောင်းရဲ့ ပူးတွဲ PDF မှာ ကြည့်နိုင်ပါတယ်။",
      "English-taught master’s majors named in the 2027 graduate scholarship guide. The university links the full catalog as a PDF attachment.",
      "此处列出 2027 年研究生奖学金简章正文中的英文授课硕士专业。完整目录见学校 PDF 附件。",
    ),
  },
  hzau: {
    catalog: hzauDirectory,
    links: [{ href: hzauGuide, label: tr("၂၀၂၇ ဝင်ခွင့်လမ်းညွှန်", "2027 admissions guide", "2027 年招生简章") }],
    programs: hzauPrograms,
    coverage: tr(
      "၂၀၂၇ ဝင်ခွင့်အတွက် တက္ကသိုလ်ရဲ့ နိုင်ငံတကာဘွဲ့လွန် မေဂျာနဲ့ ကြီးကြပ်ဆရာစာရင်းကို အသုံးပြုထားပါတယ်။",
      "Graduate majors from the university’s international programs and supervisors directory, alongside its 2027 admissions notice.",
      "依据学校国际研究生专业与导师目录以及 2027 年招生公告整理。",
    ),
  },
  ccnu: {
    catalog: ccnuCatalog,
    links: [{ href: ccnuGuide, label: tr("၂၀၂၇ ဘွဲ့လွန်ဝင်ခွင့်လမ်းညွှန်", "2027 graduate admissions guide", "2027 年研究生招生简章") }],
    programs: [],
    coverage: tr(
      "တရားဝင် ၂၀၂၇ မေဂျာစာရင်း ထုတ်ထားပါတယ်။ PDF ကို ဒေါင်းလုဒ်လုပ်ဖို့ တက္ကသိုလ်က လူဖြစ်ကြောင်း စစ်ဆေးခိုင်းပါတယ်။",
      "The university has published its 2027 major catalog. Its PDF download requires human verification.",
      "学校已发布 2027 年专业目录。下载 PDF 附件需要完成验证码验证。",
    ),
  },
  hubu: {
    catalog: "https://xxgk.hubu.edu.cn/info/1195/5842.htm",
    links: [{ href: hubuGuide, label: tr("၂၀၂၇ ပညာသင်ဆု ကြေညာချက်", "2027 scholarship notice", "2027 年奖学金公告") }],
    programs: [],
    coverage: tr(
      "၂၀၂၇ ပညာသင်ဆု ကြေညာချက်ကို ဖတ်ဖို့ WeChat က လူဖြစ်ကြောင်း စစ်ဆေးခိုင်းလို့ မေဂျာစာရင်းကို အတည်ပြုနိုင်သေးခြင်း မရှိပါ။",
      "WeChat requires human verification to open the 2027 scholarship notice. The list of majors is pending verification.",
      "微信要求完成验证后才能查看 2027 年奖学金公告，专业名单尚待核实。",
    ),
  },
  whut: {
    catalog: "https://ai.whut.edu.cn/english/edu/int/202506/t20250613_1332965.shtml",
    programs: [],
  },
  wit: {
    catalog: "https://gjxy.wit.edu.cn/",
    programs: [],
  },
};
