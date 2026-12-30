import { tr, type Translation } from "./catalog";

export type ScholarshipCategory = "csc" | "provincial" | "university";
export type ScholarshipCoverage = "full" | "partial";

export type ScholarshipGuideItem = {
  id: string;
  category: ScholarshipCategory;
  coverage: ScholarshipCoverage;
  degrees: ("bachelor" | "master" | "doctorate")[];
  sample: boolean;
  title: Translation;
  subtitle: Translation;
  description: Translation;
  highlights: Translation[];
  searchParams: Record<string, string>;
};

export const scholarshipCategoryLabels: Record<"all" | ScholarshipCategory, Translation> = {
  all: tr("အားလုံး", "All types", "全部类型"),
  csc: tr("တရုတ်အစိုးရ ပညာသင်ဆု (CSC)", "Chinese Government (CSC)", "中国政府奖学金 (CSC)"),
  provincial: tr("ပြည်နယ်အစိုးရ ပညာသင်ဆု", "Provincial Government", "省市政府奖学金"),
  university: tr("တက္ကသိုလ် ပညာသင်ဆု", "University Scholarship", "高校奖学金"),
};

export const scholarshipCoverageLabels: Record<"all" | ScholarshipCoverage, Translation> = {
  all: tr("အားလုံး", "All coverage", "全部资助"),
  full: tr("အပြည့်အစုံ (Full)", "Full coverage", "全额奖学金"),
  partial: tr("တစ်စိတ်တစ်ပိုင်း (Partial)", "Partial coverage", "部分奖学金"),
};

export const scholarshipGuides: ScholarshipGuideItem[] = [
  {
    id: "csc-type-a",
    category: "csc",
    coverage: "full",
    degrees: ["bachelor", "master", "doctorate"],
    sample: true,
    title: tr("CSC Type A (Bilateral / Embassy Track)", "CSC Type A (Bilateral / Embassy Track)", "中国政府奖学金 A 类（国别双边项目）"),
    subtitle: tr("သံရုံး သို့မဟုတ် နှစ်နိုင်ငံ ပညာရေးဌာနမှတစ်ဆင့် လျှောက်ထားခြင်း", "Applied via Chinese Embassy or designated dispatching authorities", "通过中国驻外使馆或指定派遣机构申请"),
    description: tr(
      "မြန်မာကျောင်းသားများအတွက် ဘွဲ့ကြို၊ မဟာဘွဲ့နှင့် ပါရဂူဘွဲ့အထိ လျှောက်ထားနိုင်သော အဓိက ပညာသင်ဆုလမ်းကြောင်း အကျဉ်းချုပ် (နမူနာလမ်းညွှန်)။",
      "Overview of the bilateral government scholarship pathway for Bachelor’s, Master’s, and Doctorate study (preview guide — check official Embassy/CSC notices each cycle).",
      "适用于本科、硕士与博士的双边政府奖学金途径概览（指南预览，请以每年使馆及留学基金委官方通知为准）。",
    ),
    highlights: [
      tr("ကျောင်းလခ၊ အဆောင်နှင့် အာမခံ ပံ့ပိုးမှုပုံစံ (တရားဝင်ကြေညာချက်အပေါ် မူတည်သည်)", "Typically structured around tuition, accommodation, and insurance support (verify per official call)", "一般涵盖学费、住宿与保险支持（以当年度官方简章为准）"),
      tr("တက္ကသိုလ် Pre-admission letter ရယူထားပါက ပိုမိုအားသာနိုင်သည်", "Pre-admission letters from target universities can strengthen applications", "提前获取目标高校预录取通知书有助于申请"),
    ],
    searchParams: { scholarship: "true" },
  },
  {
    id: "csc-type-b",
    category: "csc",
    coverage: "full",
    degrees: ["master", "doctorate"],
    sample: true,
    title: tr("CSC Type B (High-Level Graduate Program)", "CSC Type B (High-Level Graduate Program)", "中国政府奖学金 B 类（高水平研究生项目）"),
    subtitle: tr("တက္ကသိုလ်ထံ တိုက်ရိုက်လျှောက်ထားရသော ဘွဲ့လွန်ပညာသင်ဆု", "Direct university application track for Master’s & PhD candidates", "直接向中国高校申请的硕博研究生奖学金"),
    description: tr(
      "တရုတ်တက္ကသိုလ်များ (ဥပမာ WHU, HUST, ZJU စသဖြင့်) ထံ တိုက်ရိုက်လျှောက်ထားရသော မဟာဘွဲ့နှင့် ပါရဂူဘွဲ့ ပညာသင်ဆုလမ်းကြောင်း။",
      "Direct-to-university graduate scholarship track offered by designated Chinese universities. Always confirm university agency number and deadline on official notices.",
      "面向硕士和博士申请人的高校自主招生项目，申请前请向目标高校确认机构代码与截止日期。",
    ),
    highlights: [
      tr("မဟာဘွဲ့နှင့် ပါရဂူဘွဲ့ သုတေသနလျှောက်ထားသူများအတွက် အဓိကရည်ရွယ်သည်", "Focused primarily on Master’s and Doctoral applicants", "主要面向硕士及博士研究生申请人"),
      tr("Research Proposal နှင့် ပါမောက္ခထောက်ခံစာ ၂ စောင် ပြင်ဆင်ထားရန် လိုအပ်သည်", "Prepare a strong Research Proposal and two professor recommendation letters", "通常需准备研究计划书及两封教授推荐信"),
    ],
    searchParams: { scholarship: "true", degree: "master" },
  },
  {
    id: "provincial-gov",
    category: "provincial",
    coverage: "partial",
    degrees: ["bachelor", "master", "doctorate"],
    sample: true,
    title: tr("ပြည်နယ်နှင့် မြို့တော်အစိုးရ ပညာသင်ဆုများ", "Provincial & Municipal Government Scholarships", "省市政府来华留学奖学金"),
    subtitle: tr("Beijing, Shanghai, Hubei, Zhejiang, Yunnan စသည့် ပြည်နယ်အလိုက် ပညာသင်ဆု", "Regional scholarships (e.g., Beijing, Shanghai, Hubei, Zhejiang, Yunnan)", "北京、上海、湖北、浙江、云南等地方政府奖学金"),
    description: tr(
      "မြို့ကြီးများနှင့် ပြည်နယ်အစိုးရများက နိုင်ငံတကာကျောင်းသားများအတွက် ကျောင်းလခတစ်စိတ်တစ်ပိုင်း သို့မဟုတ် အပြည့်အစုံ ထောက်ပံ့ပေးသော ပညာသင်ဆုအမျိုးအစား။",
      "Regional scholarships awarded through host universities in major provinces and municipalities, ranging from partial tuition waivers to full support.",
      "由各省市政府设立、通过高校评选的奖学金，资助范围涵盖部分学费减免至全额资助不等。",
    ),
    highlights: [
      tr("CSC ထက် လျှောက်ထားမှု ပြိုင်ဆိုင်မှု နည်းပါးနိုင်ပြီး တက္ကသိုလ်မှတစ်ဆင့် လျှောက်ထားနိုင်သည်", "Applied directly through host universities alongside admission", "通常与入学申请同步通过目标高校提交"),
      tr("မြို့အလိုက် တက္ကသိုလ်များကို Smart Search တွင် နှိုင်းယှဉ်ရှာဖွေနိုင်သည်", "Compare universities by city in Smart Search to check regional options", "可在智能搜索中按城市筛选高校并对比资助选项"),
    ],
    searchParams: { by: "city", city: "wuhan" },
  },
  {
    id: "university-merit",
    category: "university",
    coverage: "partial",
    degrees: ["bachelor", "master", "doctorate"],
    sample: true,
    title: tr("တက္ကသိုလ် ကိုယ်ပိုင် ပညာသင်ဆုများ (President / Merit)", "University Scholarships (President / Tuition Waiver)", "高校自主奖学金（校长奖学金 / 学费减免）"),
    subtitle: tr("တက္ကသိုလ်တစ်ခုချင်းစီမှ ချီးမြှင့်သော ထူးချွန်ဆုနှင့် ကျောင်းလခလျှော့ချမှု", "Merit-based tuition waivers and stipends funded by individual universities", "由各高校自主设立的优秀新生奖学金与学费减免"),
    description: tr(
      "ပညာရည်ထူးချွန်သော နိုင်ငံတကာကျောင်းသားများအတွက် တက္ကသိုလ်ကိုယ်တိုင်က ကျောင်းလခ ၂၅%–၁၀၀% လျှော့ချပေးခြင်း သို့မဟုတ် နှစ်စဉ်ထောက်ပံ့ကြေး ပေးခြင်း။",
      "Individual university scholarships offering partial or full tuition waivers based on academic merit. Check each university’s official admissions notice for eligibility.",
      "高校依据学术成绩颁发的学费减免或生活补助，具体等级与条件以各校官方简章为准。",
    ),
    highlights: [
      tr("ကိုယ်ပိုင်စရိတ် (Self-funded) လျှောက်ထားသူများပါ ပူးတွဲလျှောက်ထားနိုင်သည့် အခွင့်အလမ်းများ ရှိသည်", "Often accessible to self-funded applicants with strong academic records", "成绩优异的自费申请人也可同步申请评定"),
      tr("တက္ကသိုလ်တစ်ခုချင်းစီ၏ တရားဝင်ဝင်ခွင့်လမ်းညွှန်တွင် အသေးစိတ် စစ်ဆေးပါ", "Verify renewal criteria and GPA requirements on official university pages", "请查阅目标高校官网确认年度评审及绩点要求"),
    ],
    searchParams: { selfFunded: "true" },
  },
];

export const guidanceSteps: {
  step: string;
  title: Translation;
  summary: Translation;
  checklist: Translation[];
}[] = [
  {
    step: "01",
    title: tr("မြို့၊ တက္ကသိုလ်နှင့် မေဂျာ ရွေးချယ်ခြင်း", "Shortlist City, University & Major", "确定城市、大学与专业"),
    summary: tr(
      "AALOKA Smart Search ကို အသုံးပြုပြီး သင့်ဘွဲ့အဆင့်၊ သင်ကြားဘာသာစကား (English / Chinese) နှင့် ဘတ်ဂျက်အလိုက် တက္ကသိုလ် ၃–၅ ကျောင်း စာရင်းပြုစုပါ။",
      "Use AALOKA Smart Search to shortlist 3–5 universities matching your degree level, teaching language (English or Chinese), and funding pathway.",
      "使用 AALOKA 智能搜索，按学位层次、授课语言与预算筛选 3–5 所目标高校。",
    ),
    checklist: [
      tr("တိုက်ရိုက်မေဂျာနှင့် ဆက်စပ်မေဂျာများ (Related Majors) ကို နှိုင်းယှဉ်ပါ", "Compare both exact and related majors across universities", "对比精确匹配专业及相关专业"),
      tr("တက္ကသိုလ်တစ်ခုချင်းစီ၏ ၂၀၂၇ တရားဝင်ဝင်ခွင့်လမ်းညွှန်ကို ဖတ်ပါ", "Read each university’s official international admissions notice", "阅读各高校官方国际招生简章"),
    ],
  },
  {
    step: "02",
    title: tr("ဝင်ခွင့်လိုအပ်ချက်နှင့် ဘာသာစကား စစ်ဆေးခြင်း", "Check Eligibility & Language Requirements", "核对申请条件与语言要求"),
    summary: tr(
      "အသက်ကန့်သတ်ချက်၊ ပညာအရည်အချင်းနှင့် ဘာသာစကားလက်မှတ် (IELTS / TOEFL သို့မဟုတ် HSK) လိုအပ်ချက်များကို တက္ကသိုလ်တရားဝင်စာမျက်နှာတွင် အတည်ပြုပါ။",
      "Confirm age limits, prior degree requirements, and language proof (IELTS/TOEFL for English-taught; HSK for Chinese-taught) directly on official university sources.",
      "在高校官网确认年龄限制、前置学历及语言要求（英文授课看 IELTS/TOEFL，中文授课看 HSK）。",
    ),
    checklist: [
      tr("အင်္ဂလိပ်သင်တန်းအတွက် IELTS / TOEFL သို့မဟုတ် English Medium Certificate စစ်ဆေးပါ", "Check IELTS/TOEFL or English-medium proof rules", "核对英文授课语言成绩或豁免条件"),
      tr("တရုတ်ဘာသာသင်တန်းအတွက် HSK 4 / HSK 5 လိုအပ်ချက် စစ်ဆေးပါ", "Check HSK 4 / HSK 5 score thresholds for Chinese-taught tracks", "核对中文授课专业 HSK 等级与分数要求"),
    ],
  },
  {
    step: "03",
    title: tr("လျှောက်လွှာ စာရွက်စာတမ်းများ ပြင်ဆင်ခြင်း", "Prepare Core Application Documents", "准备核心申请材料"),
    summary: tr(
      "ပတ်စ်ပို့၊ ပညာရေးလက်မှတ်နှင့် အမှတ်စာရင်း (Notarized English/Chinese translation)၊ Study Plan / Research Proposal၊ CV နှင့် ထောက်ခံစာများကို စနစ်တကျ စုဆောင်းပါ။",
      "Gather valid passport, notarized transcripts & diplomas, Study Plan or Research Proposal, academic CV, recommendation letters, and medical/non-criminal forms.",
      "提前准备好有效护照、公证学历与成绩单、学习/研究计划书、个人简历、推荐信、体检表及无犯罪记录证明。",
    ),
    checklist: [
      tr("ဖိုင်အားလုံးကို PDF အကြည်အလင် scan ဖတ်ပြီး နာမည်စနစ်တကျ ပေးထားပါ", "Scan all documents clearly as labeled PDFs", "所有材料扫描为清晰 PDF 并规范命名"),
      tr("Application Resources စာမျက်နှာရှိ Interactive Checklist ဖြင့် စစ်ဆေးပါ", "Track your document readiness in Application Resources", "使用申请资料页面的交互清单逐项核对"),
    ],
  },
  {
    step: "04",
    title: tr("တက္ကသိုလ် Portal နှင့် ပညာသင်ဆုစနစ်တွင် လျှောက်ထားခြင်း", "Submit Online Applications", "提交网申与奖学金申请"),
    summary: tr(
      "တက္ကသိုလ်၏ International Student Portal တွင် လျှောက်လွှာတင်ပြီး CSC ပညာသင်ဆုလျှောက်မည်ဆိုပါက CSC system တွင်ပါ Agency Number မှန်ကန်စွာ ဖြည့်သွင်းပါ။",
      "Submit your application on the university’s official online portal, and if applying for CSC, also complete the CSC portal with the exact university agency number.",
      "在目标高校国际学生网申系统提交申请；如申请 CSC 奖学金，需同步在留学基金委系统填写准确机构代码。",
    ),
    checklist: [
      tr("လျှောက်လွှာပိတ်ရက်ထက် အနည်းဆုံး ၂ ပတ်ကြိုတင်ပြီး တင်သွင်းပါ", "Submit at least 2 weeks before official deadlines", "建议至少提前两周完成网申提交"),
      tr("လျှောက်လွှာနံပါတ်နှင့် အီးမေးလ်အတည်ပြုချက်များကို သိမ်းဆည်းထားပါ", "Save application numbers and submission receipts", "妥善保存网申编号与提交回执"),
    ],
  },
  {
    step: "05",
    title: tr("အင်တာဗျူးနှင့် ဝင်ခွင့်ရလဒ် စောင့်ဆိုင်းခြင်း", "Interview & Pre-Admission Review", "面试与录取审核"),
    summary: tr(
      "တက္ကသိုလ်မှ အီးမေးလ်ဖြင့် ဆက်သွယ်လာနိုင်သော အွန်လိုင်းအင်တာဗျူး သို့မဟုတ် စာရွက်စာတမ်းထပ်တောင်းခြင်းများကို ပုံမှန်စစ်ဆေးပါ။",
      "Monitor your email and application portal regularly for online interview invitations, additional document requests, or pre-admission updates.",
      "定期查收邮箱与网申系统通知，及时配合完成线上面试或补充材料。",
    ),
    checklist: [
      tr("သင်ရွေးချယ်ထားသော မေဂျာနှင့် Study Plan အကြောင်း ရှင်းပြနိုင်အောင် ပြင်ဆင်ပါ", "Practice explaining your major motivation and Study Plan", "提前准备专业动机与学习计划问答"),
      tr("Spam / Junk mail folder ကိုပါ တစ်ပတ်တစ်ခါ စစ်ဆေးပါ", "Check spam/junk folders weekly so you never miss interview invites", "每周检查垃圾邮件箱避免遗漏通知"),
    ],
  },
  {
    step: "06",
    title: tr("Admission Notice, JW201/JW202 နှင့် X1/X2 Visa", "Admission Notice, JW Form & Student Visa", "录取通知书、JW 表与来华签证"),
    summary: tr(
      "တရားဝင် ဝင်ခွင့်စာ (Admission Notice) နှင့် JW201/JW202 (သို့) DQ Form ရရှိပြီးနောက် တရုတ်သံရုံးတွင် X1/X2 ကျောင်းသားဗီဇာ လျှောက်ထားကာ ကျောင်းတက်ရန် ပြင်ဆင်ပါ။",
      "Once you receive your official Admission Notice and JW201/JW202 (or DQ) form, apply for your X1/X2 student visa and arrange campus registration.",
      "收到正式录取通知书及 JW201/JW202（或 DQ）表后，办理 X1/X2 学生签证并准备赴华报到。",
    ),
    checklist: [
      tr("Admission Notice ပါ နာမည်၊ ပတ်စ်ပို့နံပါတ်နှင့် မေဂျာ မှန်/မမှန် ချက်ချင်းစစ်ပါ", "Double-check your name, passport number, and major on your Admission Notice", "收到录取通知书后第一时间核对个人信息"),
      tr("မူရင်းစာရွက်စာတမ်းများကို ခရီးဆောင်အိတ်ထဲတွင် ယူဆောင်သွားပါ", "Carry all original notarized documents for on-campus registration", "随身携带所有公证原件以备到校报到核验"),
    ],
  },
];

export const documentChecklistItems: {
  id: string;
  requiredFor: Translation;
  title: Translation;
  note: Translation;
}[] = [
  {
    id: "passport",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("သက်တမ်းကျန် ပတ်စ်ပို့ (Valid Passport)", "Valid Ordinary Passport", "有效普通护照首页扫描件"),
    note: tr("သက်တမ်း အနည်းဆုံး ၁ နှစ်နှင့်အထက် ကျန်နေရန် စစ်ဆေးပါ။", "Ensure at least 12+ months of remaining validity before applying.", "建议确保护照有效期至少在 12 个月以上。"),
  },
  {
    id: "diploma",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("အမြင့်ဆုံး ပညာရေးလက်မှတ် (Notarized Diploma)", "Highest Diploma / Pre-Graduation Certificate", "最高学历证明（公证件）"),
    note: tr("အင်္ဂလိပ် သို့မဟုတ် တရုတ်ဘာသာဖြင့် Notary ဘာသာပြန်ထားရန် လိုအပ်ပါသည်။", "Notarized English or Chinese translation required if original is in Burmese.", "非中英文证件需提供经公证的英文或中文翻译件。"),
  },
  {
    id: "transcript",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("ပညာရေး အမှတ်စာရင်း (Academic Transcripts)", "Official Academic Transcripts", "完整学习成绩单（公证件）"),
    note: tr("ဘာသာရပ်အားလုံးနှင့် GPA / အမှတ်စာရင်း အပြည့်အစုံ ပါဝင်ရမည်။", "Include all semesters and official grading scale if available.", "包含所有学期完整成绩及官方绩点说明。"),
  },
  {
    id: "language-cert",
    requiredFor: tr("သင်တန်းအလိုက်", "By language track", "按授课语言"),
    title: tr("ဘာသာစကား လက်မှတ် (IELTS / TOEFL / HSK)", "Language Proficiency Certificate (IELTS / TOEFL / HSK)", "语言能力证明（IELTS / TOEFL / HSK）"),
    note: tr("သက်တမ်း ၂ နှစ်အတွင်း ရှိသော လက်မှတ်ဖြစ်ရမည်။", "Confirm accepted tests and validity window on the university’s official guide.", "请确认成绩在有效期内且符合目标专业要求。"),
  },
  {
    id: "study-plan",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("Study Plan / Research Proposal", "Study Plan or Research Proposal", "来华学习计划书 / 研究计划书"),
    note: tr("ဘွဲ့ကြိုအတွက် Study Plan (800+ words)၊ ဘွဲ့လွန်အတွက် Research Proposal ရေးသားပါ။", "Outline your academic background, why China/this university, and career/research goals.", "阐述学术背景、选校动机及未来学习或科研规划。"),
  },
  {
    id: "recommendations",
    requiredFor: tr("မဟာဘွဲ့ / ပါရဂူဘွဲ့", "Master’s & PhD", "硕士及博士"),
    title: tr("ထောက်ခံစာ ၂ စောင် (Two Recommendation Letters)", "Two Recommendation Letters", "两封教授或副教授推荐信"),
    note: tr("ပါမောက္ခ သို့မဟုတ် တွဲဖက်ပါမောက္ခ ၂ ဦး၏ လက်မှတ်နှင့် ဆက်သွယ်ရန်ပါဝင်ရမည်။", "Signed by professors or associate professors with institutional email/contact.", "需由教授或副教授签名并附官方联系邮箱。"),
  },
  {
    id: "medical-form",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("Foreigner Physical Examination Form", "Foreigner Physical Examination Form", "外国人体格检查表"),
    note: tr("ဆေးစစ်ချက်သည် ၆ လအတွင်း ဖြစ်ရမည် (ဆရာဝန်လက်မှတ်နှင့် ဆေးရုံတံဆိပ်တုံး ပါရမည်)။", "Valid within 6 months, completed in English/Chinese with hospital stamp.", "需在 6 个月内完成并加盖医院公章及医生签名。"),
  },
  {
    id: "non-criminal",
    requiredFor: tr("အားလုံး", "All degrees", "全部层次"),
    title: tr("ပြစ်မှုကင်းရှင်းကြောင်း ထောက်ခံစာ (Non-Criminal Record)", "Non-Criminal Record Certificate", "无犯罪记录证明"),
    note: tr("လျှောက်ထားချိန်မတိုင်မီ ၆ လအတွင်း ထုတ်ပေးထားသော တရားဝင်လက်မှတ်ဖြစ်ရမည်။", "Typically must be issued within 6 months prior to application submission.", "通常需为提交申请前 6 个月内开具的有效证明。"),
  },
];

export const resourceGuides: {
  id: string;
  badge: Translation;
  title: Translation;
  summary: Translation;
  points: Translation[];
}[] = [
  {
    id: "study-plan-template",
    badge: tr("လမ်းညွှန် နမူနာ", "Guide framework", "写作框架"),
    title: tr("Study Plan & Statement of Purpose ဖွဲ့စည်းပုံ", "Study Plan & SOP Structure", "学习计划书结构参考"),
    summary: tr(
      "ဝင်ခွင့်ကော်မတီ စိတ်ဝင်စားစေမည့် အပိုင်း ၄ ပိုင်း ဖွဲ့စည်းပုံ။",
      "A clear 4-part structure favored by international admissions committees.",
      "受国际招生委员会认可的四段式清晰结构。",
    ),
    points: [
      tr("၁။ ပညာရေးနောက်ခံနှင့် အဓိကအောင်မြင်မှုများ (Academic Background)", "1. Academic background & key achievements", "1. 学术背景与核心成果"),
      tr("၂။ ဒီမေဂျာနှင့် တက္ကသိုလ်ကို ရွေးချယ်ရခြင်းအကြောင်းရင်း (Why This Program)", "2. Why this specific major, lab, or university", "2. 选择该专业及高校的具体原因"),
      tr("၃။ ကျောင်းတက်နေစဉ် သင်ယူ/သုတေသန အစီအစဉ် (Study & Research Plan)", "3. Concrete study & research plan by year", "3. 分阶段学习与研究规划"),
      tr("၄။ ဘွဲ့ရပြီးနောက် ရည်မှန်းချက် (Post-Graduation Impact)", "4. Career goals and contribution to Myanmar/region", "4. 毕业后的职业与社会贡献目标"),
    ],
  },
  {
    id: "cv-template",
    badge: tr("လမ်းညွှန် နမူနာ", "Guide framework", "简历框架"),
    title: tr("Academic CV ပြင်ဆင်နည်း", "Academic CV Essentials", "学术简历编写要点"),
    summary: tr(
      "စာမျက်နှာ ၁–၂ မျက်နှာအတွင်း ရှင်းလင်းသပ်ရပ်စွာ ဖော်ပြရန် အချက်များ။",
      "Keep your academic CV concise (1–2 pages) and focused on academic readiness.",
      "控制在 1–2 页，突出学术能力与科研潜力。",
    ),
    points: [
      tr("Education (GPA, Major, Graduation Year) ကို ထိပ်ဆုံးမှာ ထည့်ပါ", "Put Education, GPA, and relevant coursework at the top", "将教育背景、GPA 与核心课程置于顶部"),
      tr("Research projects, publications, internships များကို ရလဒ်နှင့်တကွ ရေးပါ", "Highlight projects, labs, publications, and internships", "重点突出科研项目、论文发表与实习经历"),
      tr("IELTS/HSK ရမှတ်နှင့် Technical skills များကို ရှင်းရှင်းလင်းလင်း ဖော်ပြပါ", "List verified language scores and technical skills cleanly", "清晰列出语言成绩与专业技能"),
    ],
  },
  {
    id: "admissions-email",
    badge: tr("မေးမြန်းရန် နမူနာ", "Outreach guide", "咨询指南"),
    title: tr("တက္ကသိုလ် ဝင်ခွင့်ရုံးနှင့် ပါမောက္ခထံ အီးမေးလ်ပို့နည်း", "Emailing Admissions Offices & Supervisors", "联系招生办与导师邮件要点"),
    summary: tr(
      "အတည်မပြုရသေးသော အချက်အလက်များကို တိုက်ရိုက်မေးမြန်းခြင်းနှင့် Acceptance Letter ရှာဖွေနည်း။",
      "How to write polite, clear inquiries to admissions officers or prospective graduate supervisors.",
      "如何向高校国际招生办或意向硕博导师撰写礼貌、清晰的咨询邮件。",
    ),
    points: [
      tr("Subject line တွင် Degree + Major + Intake year ကို တိတိကျကျ ရေးပါ", "Include Degree + Major + Intake year in the email subject", "邮件主题注明学位层次 + 专业 + 入学年份"),
      tr("ပါမောက္ခထံ ပို့ပါက ၎င်း၏ သုတေသနစာတမ်းတစ်ပုဒ်ကို ဖတ်ပြီး ချိတ်ဆက်ပြောပါ", "For supervisors, reference one of their recent papers and attach your CV", "联系导师时结合其近期研究方向并附上简历"),
      tr("မေးခွန်းများကို နံပါတ်တပ်ပြီး တိုတိုရှင်းရှင်း မေးပါ", "Keep questions numbered, concise, and respectful", "将问题分点编号，简洁明了"),
    ],
  },
];

export type SampleNoticeItem = {
  id: string;
  category: "sample";
  date: Translation;
  tag: Translation;
  title: Translation;
  summary: Translation;
  actionHref?: string;
  actionLabel?: Translation;
};

export const sampleNotices: SampleNoticeItem[] = [
  {
    id: "notice-2027-window",
    category: "sample",
    date: tr("နမူနာ · ၂၀၂၆ ဒီဇင်ဘာ", "Sample · Dec 2026", "示例 · 2026年12月"),
    tag: tr("နမူနာ အချက်အလက်", "Sample data", "示例数据"),
    title: tr("၂၀၂၇ ဝင်ခွင့်ကြေညာချက်များ စုစည်းဖော်ပြမည့်ပုံစံ", "2027 Admission Cycle Updates Preview", "2027 招生周期公告展示示例"),
    summary: tr(
      "Backend V2 API ချိတ်ဆက်ပြီးသည့်အခါ တက္ကသိုလ်အသီးသီး၏ အတည်ပြုပြီးသား ဝင်ခွင့်ဖွင့်ရက်နှင့် ပိတ်ရက်များကို ဤနေရာတွင် အချိန်နှင့်တစ်ပြေးညီ ဖော်ပြပေးပါမည်။",
      "Once synced with the live Backend V2 notices feed, verified application opening and closing dates for each university will appear here.",
      "对接后端 V2 公告接口后，各高校经核实的网申开放及截止日期将在此实时同步展示。",
    ),
    actionHref: "/search?intake=2027&from=notices",
    actionLabel: tr("၂၀၂၇ သင်တန်းများ ကြည့်ရန်", "Browse 2027 programs", "浏览 2027 课程"),
  },
  {
    id: "notice-doc-prep",
    category: "sample",
    date: tr("နမူနာ · ၂၀၂၇ ဇန်နဝါရီ", "Sample · Jan 2027", "示例 · 2027年1月"),
    tag: tr("နမူနာ အချက်အလက်", "Sample data", "示例数据"),
    title: tr("ပညာသင်ဆု လျှောက်လွှာ ပြင်ဆင်မှု သတိပေးချက် နမူနာ", "Scholarship Document Readiness Reminder Preview", "奖学金材料准备提醒示例"),
    summary: tr(
      "CSC နှင့် တက္ကသိုလ်ပညာသင်ဆု လျှောက်ထားမည့် ကျောင်းသားများအတွက် ပတ်စ်ပို့၊ Notary လက်မှတ်နှင့် ဘာသာစကားရမှတ် စစ်ဆေးရန် သတိပေးချက် ပုံစံနမူနာ။",
      "Preview of reminder notices helping scholarship applicants verify passports, notarized transcripts, and IELTS/HSK scores ahead of deadlines.",
      "用于提醒奖学金申请人提前核对护照、公证材料与语言成绩的公告卡片示例。",
    ),
    actionHref: "/resources",
    actionLabel: tr("စာရွက်စာတမ်း Checklist ကြည့်ရန်", "Open document checklist", "查看材料清单"),
  },
];

export type CommunityFieldId = "all" | "computing" | "engineering" | "medicine" | "business" | "humanities" | "law";

export const communityFields: Record<CommunityFieldId, Translation> = {
  all: tr("နယ်ပယ်အားလုံး", "All fields", "全部学科"),
  computing: tr("Computer Science & AI", "Computer Science & AI", "计算机与人工智能"),
  engineering: tr("Engineering & Architecture", "Engineering & Architecture", "工程与建筑"),
  medicine: tr("Medicine & Public Health", "Medicine & Public Health", "医学与公共卫生"),
  business: tr("Business & Economics", "Business & Economics", "商科与经济"),
  humanities: tr("Chinese & Humanities", "Chinese & Humanities", "中文与人文"),
  law: tr("Law & International Relations", "Law & International Relations", "法学与国际关系"),
};

export const communityTopics: {
  id: string;
  field: Exclude<CommunityFieldId, "all">;
  city: string;
  degreeTag: Translation;
  title: Translation;
  summary: Translation;
  searchMajor: string;
}[] = [
  {
    id: "topic-cs-wuhan",
    field: "computing",
    city: "Wuhan",
    degreeTag: tr("ဘွဲ့ကြို / မဟာဘွဲ့", "Bachelor’s & Master’s", "本科 / 硕士"),
    title: tr("Wuhan တက္ကသိုလ်များတွင် CS / Software Engineering တက်ရောက်မှု အတွေ့အကြုံ (နမူနာ)", "Studying CS & Software Engineering in Wuhan (Sample Topic)", "在武汉高校就读计算机与软件工程经验分享（示例）"),
    summary: tr(
      "English-taught နှင့် Chinese-taught သင်ရိုးကွာခြားချက်၊ lab သုတေသနအဖွဲ့ ဝင်ရောက်ပုံနှင့် ကျောင်းသားအချင်းချင်း အတွေ့အကြုံ ဖလှယ်ရန် နမူနာဆွေးနွေးချက်။",
      "Sample discussion preview on comparing English- vs Chinese-medium CS curricula, joining labs, and connecting with senior Myanmar students.",
      "探讨中英文授课计算机课程差异、加入实验室及与缅甸学长学姐交流的社区讨论示例。",
    ),
    searchMajor: "computing",
  },
  {
    id: "topic-med-tongji",
    field: "medicine",
    city: "Wuhan",
    degreeTag: tr("မဟာဘွဲ့ / ပါရဂူဘွဲ့", "Graduate Medical", "医学研究生"),
    title: tr("ဆေးပညာနှင့် Public Health ဘွဲ့လွန် သုတေသနချိတ်ဆက်မှု (နမူနာ)", "Clinical Medicine & Public Health Research Circle (Sample Topic)", "临床医学与公共卫生科研交流圈（示例）"),
    summary: tr(
      "ဆေးဘက်ဆိုင်ရာ ဘွဲ့လွန်သင်တန်းများ၊ clinical rotation နှင့် public health research topic များ ဆွေးနွေးရန် အသိုင်းအဝိုင်း နမူနာ။",
      "Preview of an academic peer circle for Myanmar medical graduates exploring MPH, Clinical Medicine, and biomedical research in China.",
      "面向医学研究生交流临床轮转、公共卫生硕士（MPH）及生物医学科研的示例讨论区。",
    ),
    searchMajor: "medicine",
  },
  {
    id: "topic-eng-lab",
    field: "engineering",
    city: "Beijing / Hangzhou",
    degreeTag: tr("မဟာဘွဲ့ / ပါရဂူဘွဲ့", "Master’s & PhD", "硕士 / 博士"),
    title: tr("အင်ဂျင်နီယာ ဘွဲ့လွန် Supervisor ဆက်သွယ်နည်း အတွေ့အကြုံ (နမူနာ)", "Contacting Engineering Lab Supervisors in China (Sample Topic)", "联系中国高校工科导师的实战经验（示例）"),
    summary: tr(
      "Research Proposal ပြင်ဆင်ပုံနှင့် ပါမောက္ခများထံ အီးမေးလ်ပို့ရာတွင် သတိထားရမည့်အချက်များကို မျှဝေမည့် နမူနာဆွေးနွေးခန်း။",
      "Sample peer-advice thread on crafting targeted emails to engineering professors and aligning research proposals with active lab work.",
      "分享如何撰写针对性套磁信及让研究计划契合实验室课题的示例交流帖。",
    ),
    searchMajor: "engineering",
  },
  {
    id: "topic-biz-shanghai",
    field: "business",
    city: "Shanghai / Wuhan",
    degreeTag: tr("ဘွဲ့ကြို / မဟာဘွဲ့", "Bachelor’s & Master’s", "本科 / 硕士"),
    title: tr("စီးပွားရေးနှင့် နိုင်ငံတကာကုန်သွယ်မှု သင်တန်းရွေးချယ်မှု (နမူနာ)", "Business & International Trade Student Network (Sample Topic)", "商科与国际贸易留学生交流圈（示例）"),
    summary: tr(
      "Business Administration, Economics နှင့် International Trade ကျောင်းသားများအတွက် internship နှင့် ဘာသာရပ်အတွေ့အကြုံ မျှဝေမှု နမူနာ။",
      "Sample community circle for Myanmar students comparing Business Administration, Economics, and Finance tracks across major Chinese cities.",
      "供工商管理、经济学与国际贸易专业学生交流课程与实习经验的社区示例。",
    ),
    searchMajor: "business",
  },
  {
    id: "topic-chinese-kunming",
    field: "humanities",
    city: "Kunming / Shanghai",
    degreeTag: tr("ဘွဲ့ကြို", "Bachelor’s", "本科"),
    title: tr("တရုတ်ဘာသာ (HSK) ပြင်ဆင်မှုနှင့် ကျောင်းတွင်းနေထိုင်မှု (နမူနာ)", "HSK Preparation & Chinese Language Study Notes (Sample Topic)", "HSK 备考与汉语言专业学习心得（示例）"),
    summary: tr(
      "တရုတ်ဘာသာသင်တန်း တက်ရောက်နေသူများ၏ HSK လေ့လာနည်းနှင့် ကျောင်းသားဘဝ အတွေ့အကြုံများ မျှဝေရန် နမူနာ။",
      "Sample student thread sharing HSK preparation tips, Chinese language programs, and adjusting to university life in China.",
      "分享 HSK 备考经验、汉语言本科学习方法及在华校园生活适应的示例讨论。",
    ),
    searchMajor: "chinese",
  },
  {
    id: "topic-law-zuel",
    field: "law",
    city: "Wuhan",
    degreeTag: tr("ဘွဲ့ကြို / မဟာဘွဲ့", "Bachelor’s & Master’s", "本科 / 硕士"),
    title: tr("International Law နှင့် နိုင်ငံတကာဆက်ဆံရေး သုတေသနအဖွဲ့ (နမူနာ)", "International Law & Policy Study Group (Sample Topic)", "国际法与国际关系研究小组（示例）"),
    summary: tr(
      "International Law နှင့် Public Policy စိတ်ဝင်စားသူ မြန်မာကျောင်းသား/သုတေသီများ ချိတ်ဆက်ဆွေးနွေးရန် နမူနာ။",
      "Sample discussion group for students exploring International Law, Economics & Law, and International Relations programs.",
      "面向国际法、财经政法与国际关系方向学生及研究者的示例交流组。",
    ),
    searchMajor: "law",
  },
];
