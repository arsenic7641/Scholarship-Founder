import { hustAdditionalGraduatePrograms } from "./hust-graduate-programs";
import type { ProfileProgram } from "./university-profiles";

const undergraduateList = "https://iso.hust.edu.cn/2027UndergraduatePrograms.pdf";
const undergraduateGuide = "https://iso.hust.edu.cn/info/1194/5144.htm";
const graduateEnglishList = "https://iso.hust.edu.cn/2027EnglishPrograms.pdf";

type Major = [english: string, chinese: string, years?: number];

// Chinese-medium entries from HUST's 2027 international undergraduate catalog.
const chineseUndergraduate: Major[] = [
  ["Intelligent Manufacturing Engineering", "智能制造工程"],
  ["Industrial Engineering", "工业工程"],
  ["Electrical Engineering and Automation", "电气工程及其自动化"],
  ["Biomedical Engineering", "生物医学工程"],
  ["Bioinformatics", "生物信息学"],
  ["Biotechnology", "生物技术"],
  ["Biological Sciences", "生物科学"],
  ["Biopharmaceuticals", "生物制药"],
  ["Electronic and Information Engineering", "电子信息工程"],
  ["Software Engineering", "软件工程"],
  ["Artificial Intelligence", "人工智能"],
  ["Automation", "自动化"],
  ["Electronic Science and Technology", "电子科学与技术"],
  ["Computer Science and Technology", "计算机科学与技术"],
  ["Data Science and Big Data Technology", "数据科学与大数据技术"],
  ["Architecture", "建筑学", 5],
  ["Urban Planning", "城乡规划"],
  ["Landscape Architecture", "风景园林"],
  ["Digital Media Art", "数字媒体艺术"],
  ["Product Design", "产品设计"],
  ["Environmental Design", "环境设计"],
  ["Civil Engineering", "土木工程"],
  ["Smart Construction", "智能建造"],
  ["Construction Management", "工程管理"],
  ["Traffic Engineering", "交通工程"],
  ["Water Conservancy and Hydropower Engineering", "水利水电工程"],
  ["Environmental Engineering", "环境工程"],
  ["Business Administration", "工商管理"],
  ["Supply Chain Management", "供应链管理"],
  ["Accounting", "会计学"],
  ["International Economics and Trade", "国际经济与贸易"],
  ["Teaching Chinese to Speakers of Other Languages", "汉语国际教育"],
  ["Chinese Language and Literature", "汉语言文学"],
  ["Law", "法学"],
  ["English", "英语"],
  ["German", "德语"],
  ["French", "法语"],
  ["Translation and Interpreting", "翻译"],
  ["Japanese", "日语"],
  ["Communication", "传播学"],
  ["Pharmacy", "药学"],
  ["Clinical Pharmacy", "临床药学", 5],
  ["Stomatology", "口腔医学", 5],
  ["Forensic Medicine", "法医学", 5],
  ["Nursing", "护理学"],
  ["Clinical Medicine", "临床医学", 5],
];

const englishUndergraduate: [string, string, number, number?][] = [
  ["Intelligent Manufacturing Engineering", "智能制造工程", 4],
  ["Telecommunications Engineering", "通信工程", 4, 30000],
  ["Software Engineering", "软件工程", 4, 30000],
  ["Biomedical Engineering", "生物医学工程", 4, 30000],
  ["Pharmacy", "药学", 4, 35000],
  ["Clinical Medicine (MBBS)", "临床医学", 6, 40000],
];

// Selected graduate entries verified against the English-medium catalog.
const englishGraduateBoth: Major[] = [
  ["Chemistry", "化学"],
  ["Mechanical Engineering", "机械工程"],
  ["Electrical Engineering", "电气工程"],
  ["Naval Architecture and Ocean Engineering", "船舶与海洋工程"],
  ["Botany", "植物学"],
  ["Microbiology", "微生物学"],
  ["Genetics", "遗传学"],
  ["Biochemistry and Molecular Biology", "生物化学与分子生物学"],
  ["Biophysics", "生物物理学"],
  ["Hydrobiology", "水生生物学"],
  ["Biomedical Engineering", "生物医学工程"],
  ["Biopharmaceuticals", "生物制药"],
  ["Bioinformatics", "生物信息学"],
  ["Biomaterials and Tissue Engineering", "生物材料与组织工程"],
  ["Information and Communication Engineering", "信息与通信工程"],
  ["Intelligent Science and Technology", "智能科学与技术"],
  ["Control Science and Engineering", "控制科学与工程"],
  ["Computer Science and Technology", "计算机科学与技术"],
  ["Civil Engineering", "土木工程"],
  ["Environmental Science and Engineering", "环境科学与工程"],
  ["Management Science and Engineering", "管理科学与工程"],
  ["Science of Business Administration", "工商管理学"],
  ["Regional Economics", "区域经济学"],
  ["Finance", "金融学"],
  ["Industrial Economics", "产业经济学"],
  ["International Trade", "国际贸易学"],
  ["Quantitative Economics", "数量经济学"],
  ["Public Administration", "公共管理"],
];

const englishMasterOnly: Major[] = [
  ["Materials Science", "材料学"],
  ["Materials Processing Engineering", "材料加工工程"],
  ["New Energy Science and Engineering", "新能源科学与工程"],
  ["International Business", "国际商务"],
];

const englishDoctorateOnly: Major[] = [
  ["Material Science and Engineering", "材料科学与工程"],
  ["Power Engineering and Engineering Thermophysics", "动力工程及工程热物理"],
  ["Land Resource Management", "土地资源管理"],
  ["Electronic Government", "电子政务"],
  ["Law", "法学"],
  ["Sociology", "社会学"],
  ["Education", "教育学"],
  ["Journalism and Communication", "新闻传播学"],
];

export const hustPrograms: ProfileProgram[] = [
  ...englishUndergraduate.map(([en, zh, years, tuition]): ProfileProgram => ({
    name: { en, zh }, year: 2027, degree: "bachelor", language: "english", years, tuition,
    source: tuition === undefined ? undergraduateList : undergraduateGuide,
  })),
  ...chineseUndergraduate.map(([en, zh, years = 4]): ProfileProgram => ({
    name: { en, zh }, year: 2027, degree: "bachelor", language: "chinese", years, source: undergraduateList,
  })),
  ...(["master", "doctorate"] as const).flatMap((degree) => [
    ...englishGraduateBoth, ...(degree === "master" ? englishMasterOnly : englishDoctorateOnly),
  ].map(([en, zh]): ProfileProgram => ({
    name: { en, zh }, year: 2027, degree, language: "english", source: graduateEnglishList,
  }))),
  ...hustAdditionalGraduatePrograms,
];
