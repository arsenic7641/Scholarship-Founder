import { tr } from "./catalog";

export const navigation = [
  ["home", tr("ပင်မစာမျက်နှာ", "Home", "首页")],
  ["universities", tr("တက္ကသိုလ်များ", "Universities", "大学")],
  ["scholarships", tr("ပညာသင်ဆုများ", "Scholarships", "奖学金")],
  ["guidance", tr("လျှောက်ထားမှုလမ်းညွှန်", "Application Guidance", "申请指南")],
  ["resources", tr("လျှောက်လွှာအထောက်အကူများ", "Application Resources", "申请资料")],
  ["community", tr("သုတေသနအသိုင်းအဝိုင်း", "Research Community", "研究交流")],
  ["notices", tr("ဝင်ခွင့်ကြေညာချက်များ", "Admission Notices", "招生公告")],
] as const;

export const copy = {
  audience: tr("မြန်မာကျောင်းသားများအတွက် ပညာရေးလမ်းညွှန်", "A study guide for Myanmar students", "缅甸学生留学指南"),
  title: tr("တရုတ်နိုင်ငံမှာ ပညာသင်ယူဖို့", "Your path to studying", "开启你的"),
  accent: tr("ဒီကနေ စတင်လိုက်ပါ", "in China starts here", "中国留学之旅"),
  intro: tr("တက္ကသိုလ်၊ ဘာသာရပ်နဲ့ ပညာသင်ဆုတွေကို တစ်နေရာတည်းမှာ ရှာဖွေပါ။", "Explore universities, programs and scholarships in one place.", "在这里探索大学、专业和奖学金。"),
  searchTitle: tr("သင့်အတွက် သင့်တော်တဲ့ သင်တန်းကို ရှာပါ", "Find your study program", "寻找适合你的课程"),
  searchSubtitle: tr(
    "မြို့၊ တက္ကသိုလ်၊ မေဂျာ သို့မဟုတ် ဘွဲ့အဆင့် မည်သည့်အပိုင်းမှမဆို စတင်ရှာဖွေပြီး အဆင့်ဆင့် စစ်ထုတ်နိုင်ပါသည်။",
    "Start from City, University, Major, or Degree and refine progressively.",
    "可从城市、大学、专业或学位任意维度开始搜索，并逐步筛选。",
  ),
  search: tr("ရှာဖွေမည်", "Search", "搜索"),
  placeholder: tr("မြို့၊ တက္ကသိုလ်၊ မေဂျာ သို့မဟုတ် ဘွဲ့အဆင့် ရိုက်ရှာပါ", "Search city, university, major, or degree", "输入城市、大学、专业或学位"),
  quick: tr("အမြန်ရှာဖွေရန်", "Explore by category", "按类别探索"),
  refine: tr("စစ်ထုတ်ရန်", "Filters", "筛选"),
  moreFilters: tr("အသေးစိတ် စစ်ထုတ်မှုများ", "More filters", "高级筛选"),
  hideFilters: tr("စစ်ထုတ်မှုများ ဖျောက်ရန်", "Hide filters", "收起筛选"),
  any: tr("အားလုံး", "Any", "不限"),
  yes: tr("ရှိသည်", "Available", "有"),
  no: tr("မရှိပါ", "Unavailable", "无"),
  clear: tr("စစ်ထုတ်မှုများ ရှင်းရန်", "Clear filters", "清除筛选"),
  results: tr("ရှာဖွေမှုရလဒ်များ", "Search results", "搜索结果"),
  exactMatches: tr("တိုက်ရိုက်ကိုက်ညီသော မေဂျာများ", "Exact major matches", "精确匹配专业"),
  relatedMajors: tr("ဆက်စပ်ဘာသာရပ်များ", "Related majors", "相关专业推荐"),
  relatedMajorsNote: tr(
    "သင့်ရှာဖွေမှုနှင့် ဆက်စပ်သော အခြားဘာသာရပ်များကို နှိုင်းယှဉ်ကြည့်ရှုနိုင်ပါသည်။",
    "Explore closely related majors in the same academic field.",
    "以下为同领域相关专业，供您拓展对比。",
  ),
  availableDegrees: tr("ရရှိနိုင်သော ဘွဲ့အဆင့်များ", "Available degrees", "开设学位层次"),
  noResults: tr("ကိုက်ညီသော သင်တန်း မတွေ့ပါ။ စစ်ထုတ်မှုများကို ပြောင်းပြီး ထပ်ရှာပါ။", "No programs match. Try changing your filters.", "没有符合条件的课程。请调整筛选条件。"),
  universityWebsite: tr("တက္ကသိုလ် ဝက်ဘ်ဆိုက်", "University website", "大学官网"),
  admissionsGuide: tr("တရားဝင် ဝင်ခွင့်လမ်းညွှန်", "Official admissions guide", "官方招生简章"),
  curriculum: tr("သင်ရိုးညွှန်းတမ်း", "Curriculum", "培养方案"),
  intakeYear: tr("ဝင်ခွင့်ကာလ", "Intake", "入学批次"),
  duration: tr("သင်တန်းကာလ", "Duration", "学制"),
  tuition: tr("ကျောင်းလခ (အများဆုံး)", "Max tuition", "最高学费"),
  teachingLanguage: tr("သင်ကြားမည့်ဘာသာစကား", "Teaching language", "授课语言"),
  scholarshipAvailable: tr("ပညာသင်ဆု ရနိုင်သည်", "Scholarship available", "提供奖学金"),
  selfFundedAvailable: tr("ကိုယ်ပိုင်စရိတ် ရနိုင်သည်", "Self-funded available", "可自费申请"),
  verifiedLabel: tr("၂၀၂၇ တရားဝင်စာရင်း", "2027 Official Notice", "2027 官方目录"),
  sample: tr("နမူနာ အချက်အလက်", "Sample data", "示例数据"),
  sampleNote: tr(
    "နမူနာတံဆိပ်ပါသော သင်တန်း၊ ကျောင်းလခနှင့် ဝင်ခွင့်အချက်အလက်များသည် Phase 1 စမ်းသပ်ပြသရန် mock data များ ဖြစ်ပါသည်။",
    "Items marked Sample data are mock preview entries for Phase 1. Always verify official university admissions notices.",
    "标有“示例数据”的课程、学费与公告为第一阶段演示数据，请以大学官方招生简章为准。",
  ),
  featured: tr("အထူးဖော်ပြထားသော တက္ကသိုလ်များ", "Featured universities", "精选大学"),
  cities: tr("မြို့အလိုက် ရှာဖွေပါ", "Explore by city", "按城市探索"),
  pathways: tr("ပညာသင်ယူနိုင်မည့် လမ်းကြောင်းများ", "Find your funding pathway", "探索留学资助途径"),
  funded: tr("ပညာသင်ဆုဖြင့် တက်ရောက်ခြင်း", "Scholarship pathway", "奖学金途径"),
  paid: tr("ကိုယ်ပိုင်စရိတ်ဖြင့် တက်ရောက်ခြင်း", "Self-funded pathway", "自费途径"),
  fundedDescription: tr("ပညာသင်ဆု ရနိုင်သော သင်တန်းများနှင့် တက္ကသိုလ်များကို ရှာဖွေပါ။", "Browse universities and programs with scholarship options.", "查看提供奖学金选项的大学与课程。"),
  paidDescription: tr("ကိုယ်ပိုင်စရိတ်ဖြင့် တက်ရောက်နိုင်သော သင်တန်းများကို ရှာဖွေပါ။", "Browse programs with self-funded tuition pathways.", "查看可自费就读的课程与学费信息。"),
  latest: tr("နောက်ဆုံးရ ပညာသင်ဆုများ", "Latest scholarships", "最新奖学金"),
  explore: tr("ကြည့်ရန်", "Explore", "查看"),
  viewDetails: tr("အသေးစိတ်ကြည့်ရန်", "View Details", "查看详情"),
  listedPrograms: tr("ဖော်ပြထားသော သင်တန်းများ", "Listed program options", "收录专业数量"),
  englishAvailable: tr("အင်္ဂလိပ်သင်တန်းရှိသည်", "English Available", "提供英文授课"),
  updates2027: tr("2027 updates", "2027 updates", "2027 更新"),
  admissionsOverview: tr("ဝင်ခွင့်အကျဉ်းချုပ်", "ADMISSIONS OVERVIEW", "招生概览"),
  verifiedOverviewNote: tr(
    "၂၀၂၇ နိုင်ငံတကာသင်တန်းစာရင်း အတည်ပြုထားပြီး ဘွဲ့အဆင့်နှင့် ဘာသာစကားအလိုက် စစ်ထုတ်ကြည့်ရှုနိုင်ပါသည်။",
    "2027 international catalog verified. Check degree levels, teaching languages, and official sources.",
    "已核实 2027 年国际招生目录，可按学位层次与授课语言筛选查看。",
  ),
  officialLinkOverviewNote: tr(
    "သင်တန်းစာရင်းနှင့် ဝင်ခွင့်လိုအပ်ချက်များကို တက္ကသိုလ်၏ တရားဝင် ဝင်ခွင့်စာမျက်နှာတွင် ကြည့်ရှုပါ။",
    "Check the official international admissions link for verified program lists and requirements.",
    "请前往高校官方国际招生页面查看完整专业目录与申请条件。",
  ),
  sampleOverviewNote: tr(
    "စမ်းသပ်ပြသရန် နမူနာသင်တန်းများ ဖော်ပြထားပါသည်။ လျှောက်ထားမီ တရားဝင်ဝက်ဘ်ဆိုက်တွင် အတည်ပြုပါ။",
    "Sample preview programs listed. Confirm latest entry requirements on the official university site.",
    "当前为示例预览课程，申请前请前往大学官网核实最新招生要求。",
  ),
  allPrograms: tr("သင်တန်းအားလုံး ကြည့်ရန်", "Browse programs", "浏览课程"),
  open: tr(
    "အကောင့်မလိုဘဲ ပညာရေးအချက်အလက်အားလုံးကို အခမဲ့ ကြည့်ရှုနိုင်ပါသည်။ ကိုယ်ပိုင်မှတ်တမ်းနှင့် သုတေသနချိတ်ဆက်မှုအတွက်သာ အကောင့်ဖွင့်ရန် ရွေးချယ်နိုင်ပါသည်။",
    "All public educational information is open without registration. Optional accounts are only for personal tracking and academic networking.",
    "无需注册即可免费浏览所有公开留学信息；账号仅用于个人进度记录和学术交流（可选）。",
  ),
  openBadge: tr("အကောင့်မလိုဘဲ အခမဲ့ ကြည့်ရှုနိုင်သည်", "Open access · No login required", "无需登录 · 公开访问"),
  optionalAccount: tr("အကောင့် (ရွေးချယ်နိုင်သည်)", "Account (Optional)", "账号（可选）"),
  year: tr("နှစ်", "yr", "年"),
  feeUnit: tr("ယွမ် / နှစ်", "CNY / year", "元 / 年"),
  universitiesUnit: tr("ကျောင်း", "universities", "所大学"),
  programsUnit: tr("သင်တန်း", "programs", "个专业"),
  backToSearch: tr("ရှာဖွေမှုရလဒ်များသို့ ပြန်သွားရန်", "Back to search results", "返回搜索结果"),
};

export const categoryLabels = {
  all: tr("အားလုံး", "All", "全部"),
  city: tr("မြို့", "City", "城市"),
  university: tr("တက္ကသိုလ်", "University", "大学"),
  major: tr("မေဂျာ", "Major", "专业"),
  degree: tr("ဘွဲ့အဆင့်", "Degree", "学位"),
} as const;

export const scholarshipItems = [
  {
    target: "whu",
    tag: tr("တရားဝင် ၂၀၂၇", "Official 2027", "2027 官方"),
    sample: false,
    title: tr("တရုတ်အစိုးရ ပညာသင်ဆု (CSC · WHU)", "Chinese Government Scholarship (WHU)", "中国政府奖学金（武汉大学）"),
    description: tr(
      "Wuhan University ၏ ၂၀၂၇ ဘွဲ့လွန် Youth of Excellence နှင့် Type B ပညာသင်ဆု ဝင်ခွင့်လမ်းကြောင်းများ။",
      "2027 Youth of Excellence and Type B graduate scholarship tracks published by Wuhan University.",
      "武汉大学 2027 年卓越奖学金及高水平研究生 B 类奖学金项目。",
    ),
  },
  {
    target: "tsinghua",
    tag: tr("နမူနာ အချက်အလက်", "Sample data", "示例数据"),
    sample: true,
    title: tr("နည်းပညာဘာသာရပ် ပညာသင်ဆု (နမူနာ)", "Technology Study Scholarship (Sample)", "技术类专业奖学金（示例）"),
    description: tr(
      "ကွန်ပျူတာသိပ္ပံနှင့် အင်ဂျင်နီယာသင်တန်းများအတွက် ပညာသင်ဆု ရှာဖွေပုံ နမူနာ။",
      "A mock preview showing how technology scholarship filters work in Smart Search.",
      "展示计算机与工程专业奖学金筛选效果的演示示例。",
    ),
  },
  {
    target: "zhejiang",
    tag: tr("နမူနာ အချက်အလက်", "Sample data", "示例数据"),
    sample: true,
    title: tr("ဘွဲ့လွန် သုတေသန ပညာသင်ဆု (နမူနာ)", "Graduate Research Scholarship (Sample)", "研究生科研奖学金（示例）"),
    description: tr(
      "မဟာဘွဲ့နှင့် ပါရဂူဘွဲ့ သင်တန်းများအတွက် ပညာသင်ဆု စစ်ထုတ်ကြည့်ရှုပုံ နမူနာ။",
      "A mock preview for comparing Master’s and Doctorate funding options.",
      "展示硕士与博士奖学金筛选对比的演示示例。",
    ),
  },
];

export const noticeItems = [
  {
    date: tr("နမူနာ · ၂၀၂၆ ဒီဇင်ဘာ", "Sample · Dec 2026", "示例 · 2026年12月"),
    title: tr("၂၀၂၇ ဝင်ခွင့်ကြေညာချက် ဖော်ပြမည့်ပုံစံ", "2027 Admission Announcement Preview", "2027 招生公告展示示例"),
    description: tr(
      "တက္ကသိုလ်အသီးသီး၏ ဝင်ခွင့်ရက်ချိန်းနှင့် လျှောက်လွှာပိတ်ရက်များကို အတည်ပြုပြီးသည်နှင့် ဤနေရာတွင် ဖော်ပြပေးပါမည်။",
      "Verified university application windows and deadline alerts will appear here as admissions offices publish them.",
      "各高校官方申请开放及截止日期核实后，将在此板块同步更新。",
    ),
  },
  {
    date: tr("နမူနာ · ၂၀၂၇ ဇန်နဝါရီ", "Sample · Jan 2027", "示例 · 2027年1月"),
    title: tr("လျှောက်လွှာ ပြင်ဆင်မှု သတိပေးချက် ပုံစံ", "Application Preparation Reminder Preview", "申请材料准备提醒示例"),
    description: tr(
      "ပတ်စ်ပို့၊ ပညာရေးလက်မှတ်နှင့် ဘာသာစကားရမှတ် (IELTS/HSK) စစ်ဆေးရန် သတိပေးချက် နမူနာ။",
      "An example reminder card for checking passport validity, transcripts, and IELTS/HSK certificates before applying.",
      "用于提醒核对护照、成绩单及语言证明（IELTS/HSK）的示例通知。",
    ),
  },
];

export const guideItems = [
  {
    id: "guidance",
    badge: tr("လမ်းညွှန် နမူနာ", "Guide preview", "指南预览"),
    title: navigation[3][1],
    description: tr(
      "မြို့၊ ဘာသာရပ်နှင့် ဘွဲ့အဆင့်အလိုက် သင်တန်းများကို နှိုင်းယှဉ်ပြီး ပညာသင်ဆု သို့မဟုတ် ကိုယ်ပိုင်စရိတ် လမ်းကြောင်းကို အဆင့်ဆင့် ရွေးချယ်နည်း။",
      "Compare programs by city, major, and degree, then prepare scholarship or self-funded applications using official university notices.",
      "按城市、专业和学位对比课程，结合高校官方简章分步准备奖学金或自费申请。",
    ),
    bullets: [
      tr("၁။ မြို့၊ တက္ကသိုလ်၊ မေဂျာ နှင့် ဘွဲ့အဆင့် ရွေးချယ်ခြင်း", "1. Shortlist city, university, major & degree", "1. 确定城市、大学、专业与学位层次"),
      tr("၂။ သင်ကြားဘာသာစကားနှင့် ဝင်ခွင့်လိုအပ်ချက် စစ်ဆေးခြင်း", "2. Check language track & official requirements", "2. 核对授课语言与官方申请要求"),
      tr("၃။ တရားဝင် ဝင်ခွင့်ပေါ်တယ်တွင် လျှောက်ထားခြင်း", "3. Submit via official admissions portals", "3. 通过高校官方招生系统提交申请"),
    ],
    ctaHref: "/search",
    ctaLabel: tr("သင်တန်းများ နှိုင်းယှဉ်ရန်", "Compare programs", "对比课程"),
  },
  {
    id: "resources",
    badge: tr("အထောက်အကူ နမူနာ", "Resource preview", "资料预览"),
    title: navigation[4][1],
    description: tr(
      "Study Plan, CV, Recommendation Letter နှင့် စာရွက်စာတမ်း စစ်ဆေးရန် checklist များကို တစ်နေရာတည်းတွင် အလွယ်တကူ စုစည်းထားမည့် အပိုင်း။",
      "Structured checklists for Study Plans, CVs, recommendation letters, and official transcript preparation (mock preview for Phase 1).",
      "汇集学习计划书、个人简历、推荐信及公证材料清单的申请资料专区（第一阶段预览）。",
    ),
    bullets: [
      tr("ပညာရေးလက်မှတ်နှင့် အမှတ်စာရင်း စစ်ဆေးရန်စာရင်း", "Academic transcript & diploma checklist", "学历学位与成绩单核对清单"),
      tr("Study Plan နှင့် Research Proposal ဖွဲ့စည်းပုံ နမူနာ", "Study Plan & Research Proposal structure", "学习计划与研究计划结构参考"),
      tr("တက္ကသိုလ် ဝင်ခွင့်ရုံးများသို့ မေးမြန်းရန် မေးခွန်းများ", "Questions for international admissions offices", "致高校国际招生办咨询要点"),
    ],
    ctaHref: "/search?scholarship=true",
    ctaLabel: tr("ပညာသင်ဆု သင်တန်းများ ကြည့်ရန်", "Browse scholarship programs", "查看奖学金课程"),
  },
  {
    id: "community",
    badge: tr("အကောင့် ရွေးချယ်နိုင်သည်", "Optional account", "可选账号功能"),
    title: navigation[5][1],
    description: tr(
      "တရုတ်နိုင်ငံရှိ မြန်မာကျောင်းသားများနှင့် သုတေသီများအကြား ဘာသာရပ်အလိုက် အတွေ့အကြုံမျှဝေရန်နှင့် သုတေသနချိတ်ဆက်ရန် အသိုင်းအဝိုင်း။",
      "Connect with Myanmar students and researchers in China by academic field. Public browsing is open; accounts will be optional for networking.",
      "连接在华缅甸留学生与科研人员，按学科分享经验与学术合作；公开浏览免登录，社交互动可选注册。",
    ),
    bullets: [
      tr("ဘာသာရပ်အလိုက် သုတေသနအဖွဲ့များ (CS, Engineering, Medicine)", "Field circles (CS, Engineering, Medicine)", "按学科划分的学术交流圈"),
      tr("လက်ရှိတက်ရောက်နေသူများထံမှ ကျောင်းတွင်းအတွေ့အကြုံများ", "Peer insights from current students", "在读学长学姐校园经验分享"),
      tr("အကောင့်မလိုဘဲ အများပြည်သူဆိုင်ရာ ဆွေးနွေးချက်များ ဖတ်ရှုနိုင်ခြင်း", "Read public discussions without signing in", "无需注册即可阅读公开学术讨论"),
    ],
    ctaHref: "/search?degree=master",
    ctaLabel: tr("ဘွဲ့လွန်သင်တန်းများ ရှာရန်", "Explore graduate programs", "探索研究生课程"),
  },
];
