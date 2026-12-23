import type { ProfileProgram } from "./university-profiles";

type Major = [english: string, chinese: string];

const masterSource = "https://iso.hust.edu.cn/2027MasterPrograms.pdf";
const doctorateSource = "https://iso.hust.edu.cn/2027DoctoralPrograms.pdf";
const medicalSource = "https://iso.hust.edu.cn/2027MedicalGraduatePrograms.pdf";

const chineseBoth: Major[] = [
  ["Chemistry", "化学"],
  ["Electrical Engineering", "电气工程"],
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
  ["Computer Science and Technology", "计算机科学与技术"],
  ["Architecture", "建筑学"],
  ["Landscape Architecture", "风景园林"],
  ["Civil Engineering", "土木工程"],
  ["Environmental Science and Engineering", "环境科学与工程"],
  ["Regional Economics", "区域经济学"],
  ["Finance", "金融学"],
  ["Industrial Economics", "产业经济学"],
  ["International Trade", "国际贸易学"],
  ["Quantitative Economics", "数量经济学"],
  ["Applied Linguistics", "应用语言学"],
  ["Chinese Philology", "汉语言文字学"],
  ["Literary Theory", "文艺学"],
  ["Chinese Ancient Literature", "中国古代文学"],
  ["Modern and Contemporary Chinese Literature", "中国现当代文学"],
  ["Comparative Literature and World Literature", "比较文学与世界文学"],
  ["International Chinese Language Education", "国际中文教育"],
  ["Journalism and Communication", "新闻传播学"],
];

const chineseMasterOnly: Major[] = [
  ["Materials Science", "材料学"],
  ["Materials Processing Engineering", "材料加工工程"],
  ["Software Engineering", "软件工程"],
  ["Master of Business Administration", "工商管理硕士"],
];

const chineseDoctorateOnly: Major[] = [
  ["Physics", "物理学"],
  ["Material Science and Engineering", "材料科学与工程"],
  ["Power Engineering and Engineering Thermophysics", "动力工程及工程热物理"],
  ["Optical Engineering", "光学工程"],
  ["Law", "法学"],
];

const mainCampusPrograms = (["master", "doctorate"] as const).flatMap((degree) => {
  const source = degree === "master" ? masterSource : doctorateSource;
  const degreeSpecific = degree === "master" ? chineseMasterOnly : chineseDoctorateOnly;
  const ordinaryPrograms = [...chineseBoth, ...degreeSpecific].map(([en, zh]): ProfileProgram => ({
    name: { en, zh }, degree, language: "chinese", year: 2027, source,
  }));
  // The doctoral catalog offers this major through two different schools.
  const electronicsDepartments = [
    { en: "School of Integrated Circuits", zh: "集成电路学院" },
    ...(degree === "doctorate" ? [{ en: "School of Optical and Electronic Information", zh: "光学与电子信息学院" }] : []),
  ];
  return [
    ...ordinaryPrograms,
    ...electronicsDepartments.map((department): ProfileProgram => ({
      name: { en: "Electronic Science and Technology", zh: "电子科学与技术" },
      department, degree, language: "chinese", year: 2027, source,
    })),
  ];
});

type MedicalMajor = [...Major, onlyDegree?: "master" | "doctorate"];

const schoolsMajors: MedicalMajor[] = [
  ["Stomatology", "口腔医学", "master"],
  ["Pharmacy", "药学"],
  ["Social Medicine and Health Management", "社会医学与卫生事业管理", "master"],
  ["Health Information Management", "卫生信息管理", "master"],
];

const unionMajors: MedicalMajor[] = [
  ["Internal Medicine - Cardiovascular Disease", "内科学（心血管病）"],
  ["Internal Medicine - Hemopathy", "内科学（血液病）"],
  ["Internal Medicine - Respiratory Disease", "内科学（呼吸系病）"],
  ["Internal Medicine - Digestive Disease", "内科学（消化系病）"],
  ["Internal Medicine - Endocrinology", "内科学（内分泌与代谢病）"],
  ["Internal Medicine - Nephropathy", "内科学（肾病）"],
  ["Internal Medicine - Rheumatology", "内科学（风湿）"],
  ["Internal Medicine - Infectious Disease", "内科学（感染病学）"],
  ["Pediatrics", "儿科学"],
  ["Geriatrics", "老年医学"],
  ["Neurology", "神经病学"],
  ["Dermatology and Venereology", "皮肤病与性病学"],
  ["Radiology", "放射影像学"],
  ["Ultrasonography", "超声医学"],
  ["Nuclear Medicine", "核医学"],
  ["Orthopaedics", "骨科学"],
  ["Surgery - General Surgery", "外科学（普外科）"],
  ["Surgery - Urology", "外科学（泌尿外科）"],
  ["Surgery - Cardiac Surgery", "外科学（心外科）"],
  ["Surgery - Plastic Surgery", "外科学（整形外科）"],
  ["Surgery - Neurosurgery", "外科学（神经外科）"],
  ["Surgery - Thoracic Surgery", "外科学（胸外科）"],
  ["Surgery - Hand Surgery", "外科学（手外科）"],
  ["Surgery - Traumatology", "外科学（创伤外科）"],
  ["Pediatric Surgery", "儿外科学"],
  ["Obstetrics and Gynecology", "妇产科学"],
  ["Ophthalmology", "眼科学"],
  ["Otolaryngology", "耳鼻咽喉科学"],
  ["Oncology", "肿瘤学"],
  ["Rehabilitation Medicine and Physical Therapy", "康复医学与理疗学"],
  ["Anesthesiology", "麻醉学"],
  ["Emergency Medicine", "急诊医学"],
  ["General Medicine", "全科医学"],
  ["Clinical Laboratory Diagnostics", "临床检验诊断学", "master"],
  ["Clinical Pathology", "临床病理"],
  ["Radiation Oncology", "放射肿瘤学"],
  ["Critical Care Medicine", "重症医学"],
];

const tongjiMajors: MedicalMajor[] = [
  ["Internal Medicine - Cardiovascular Diseases", "内科学（心血管系统疾病）"],
  ["Internal Medicine - Hematological Diseases", "内科学（血液系统疾病）"],
  ["Internal Medicine - Respiratory Diseases", "内科学（呼吸系统疾病）"],
  ["Internal Medicine - Gastrointestinal Diseases", "内科学（消化系统疾病）"],
  ["Internal Medicine - Endocrine and Metabolic Diseases", "内科学（内分泌与代谢性疾病）"],
  ["Internal Medicine - Renal Diseases", "内科学（肾脏疾病）"],
  ["Internal Medicine - Rheumatic Diseases", "内科学（风湿性疾病）"],
  ["Internal Medicine - Allergic Diseases", "内科学（过敏性疾病）"],
  ["Pediatrics", "儿科学"],
  ["Geriatrics", "老年医学"],
  ["Neurology", "神经病学"],
  ["Psychiatry and Mental Health", "精神病与精神卫生学"],
  ["Dermatology and Venereology", "皮肤病与性病学"],
  ["Radiology", "放射影像学"],
  ["Ultrasonography", "超声医学"],
  ["Nuclear Medicine", "核医学"],
  ["Clinical Laboratory Diagnostics", "临床检验诊断学"],
  ["Surgery - Hepato-Pancreato-Biliary", "外科学（肝胆胰外科学）"],
  ["Surgery - Thyroid and Breast Surgery", "外科学（甲乳外科学）"],
  ["Surgery - Gastrointestinal Surgery", "外科学（胃肠外科学）"],
  ["Surgery - Organ Transplantation", "外科学（器官移植学）"],
  ["Surgery - Orthopedic Surgery", "外科学（骨外科学）"],
  ["Surgery - Urologic Surgery", "外科学（泌尿外科学）"],
  ["Surgery - Thoracic Surgery", "外科学（胸外科学）"],
  ["Surgery - Cardiac and Great Vascular Surgery", "外科学（心脏大血管外科学）"],
  ["Surgery - Neurosurgery", "外科学（神经外科学）"],
  ["Surgery - Plastic Surgery", "外科学（整形外科学）"],
  ["Surgery - Trauma Surgery", "外科学（创伤外科学）"],
  ["Surgery - Pediatric Surgery", "外科学（小儿外科学）"],
  ["Obstetrics and Gynecology", "妇产科学"],
  ["Ophthalmology", "眼科学"],
  ["Otolaryngology", "耳鼻咽喉科学"],
  ["Oncology", "肿瘤学"],
  ["Rehabilitation Medicine and Physical Therapy", "康复医学与理疗学"],
  ["Clinical Pathology", "临床病理", "master"],
  ["Sports Medicine", "运动医学"],
  ["Anesthesiology", "麻醉学"],
  ["Emergency Medicine", "急诊医学"],
  ["Critical Care Medicine", "重症医学"],
  ["General Medicine", "全科医学"],
  ["Radiation Oncology", "放射肿瘤学"],
];

const medicalDepartments = [
  { name: { en: "Tongji Medical College", zh: "同济医学院" }, majors: schoolsMajors },
  { name: { en: "Union Hospital", zh: "协和医院" }, majors: unionMajors },
  { name: { en: "Tongji Hospital", zh: "同济医院" }, majors: tongjiMajors },
];

const medicalPrograms = medicalDepartments.flatMap(({ name: department, majors }) =>
  majors.flatMap(([en, zh, onlyDegree]) => {
    const degrees = onlyDegree ? [onlyDegree] : ["master", "doctorate"] as const;
    return degrees.map((degree): ProfileProgram => ({
      name: { en, zh }, department, degree, language: "chinese", year: 2027,
      category: "medical", source: medicalSource,
    }));
  }),
);

export const hustAdditionalGraduatePrograms = [...mainCampusPrograms, ...medicalPrograms];
