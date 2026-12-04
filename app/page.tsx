"use client";

import React, { useState, useEffect, useMemo } from "react";

type Lang = "my" | "en" | "zh";

interface University {
  id: string;
  name: Record<Lang, string>;
  city: Record<Lang, string>;
  degrees: ("Bachelor" | "Master" | "PhD")[];
  languages: ("English" | "Chinese")[];
  scholarship: string;
  requirement: string;
  deadline: string;
  tuition: string;
  summary: Record<Lang, string>;
}

const UNIVERSITIES: University[] = [
  {
    id: "tsinghua",
    name: {
      my: "Tsinghua University (ချင်းဟွာတက္ကသိုလ်)",
      en: "Tsinghua University",
      zh: "清华大学 (Tsinghua University)",
    },
    city: { my: "ပေကျင်း", en: "Beijing", zh: "北京" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC Type A / Type B / Beijing Gov",
    requirement: "IELTS 6.5+ / HSK 5+",
    deadline: "Feb 28, 2027",
    tuition: "26,000 - 40,000 RMB/yr",
    summary: {
      my: "တရုတ်နိုင်ငံ၏ ထိပ်တန်းအင်ဂျင်နီယာနှင့် နည်းပညာတက္ကသိုလ်ဖြစ်ပြီး အင်္ဂလိပ်ဘာသာဖြင့် သင်ကြားသော Master/PhD မေဂျာများစွာ ရှိပါသည်။",
      en: "China's premier engineering and technology university offering extensive English-taught graduate programs.",
      zh: "中国顶尖的工程与科技类大学，提供丰富的英文授课硕博项目。",
    },
  },
  {
    id: "pku",
    name: {
      my: "Peking University (ပေကျင်းတက္ကသိုလ်)",
      en: "Peking University",
      zh: "北京大学 (Peking University)",
    },
    city: { my: "ပေကျင်း", en: "Beijing", zh: "北京" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC Type A / Type B / Yenching",
    requirement: "IELTS 6.5+ / HSK 6",
    deadline: "Mar 15, 2027",
    tuition: "26,000 - 45,000 RMB/yr",
    summary: {
      my: "သိပ္ပံ၊ စီးပွားရေးနှင့် လူမှုရေးသိပ္ပံဘာသာရပ်များတွင် ထူးချွန်ပြီး နိုင်ငံတကာပညာသင်ဆု အခွင့်အလမ်းများစွာ ပေးအပ်ပါသည်။",
      en: "Renowned for sciences, economics, and humanities with prestigious international fellowships.",
      zh: "在理学、经济学与人文社科领域享有盛誉，提供多项国际奖学金。",
    },
  },
  {
    id: "hust",
    name: {
      my: "Huazhong Univ. of Science & Tech (HUST)",
      en: "Huazhong University of Science and Technology",
      zh: "华中科技大学 (HUST)",
    },
    city: { my: "ဝူဟန်", en: "Wuhan", zh: "武汉" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC Type B / Silk Road / University",
    requirement: "IELTS 6.0+ / HSK 4+",
    deadline: "Mar 31, 2027",
    tuition: "20,000 - 38,000 RMB/yr",
    summary: {
      my: "အင်ဂျင်နီယာ၊ ဆေးပညာနှင့် ကွန်ပျူတာသိပ္ပံဘာသာရပ်များတွင် အလွန်နာမည်ကြီးပြီး မြန်မာကျောင်းသားများ အများအပြား တက်ရောက်လျက်ရှိပါသည်။",
      en: "Top-ranked in engineering, medicine, and ICT with strong CSC scholarship support for international students.",
      zh: "在工科、医学与信息工程领域实力雄厚，深受国际学生欢迎。",
    },
  },
  {
    id: "zju",
    name: {
      my: "Zhejiang University (ကျဲ့ကျန်းတက္ကသိုလ်)",
      en: "Zhejiang University",
      zh: "浙江大学 (Zhejiang University)",
    },
    city: { my: "ဟန်ကျိုး", en: "Hangzhou", zh: "杭州" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC Type B / Zhejiang Provincial",
    requirement: "IELTS 6.0+ / HSK 5+",
    deadline: "Mar 15, 2027",
    tuition: "22,800 - 39,800 RMB/yr",
    summary: {
      my: "နည်းပညာနှင့် စီးပွားရေးတိုးတက်သော ဟန်ကျိုးမြို့တွင် တည်ရှိပြီး သုတေသနအခြေပြု မေဂျာများအတွက် အထူးသင့်တော်ပါသည်။",
      en: "Located in tech-hub Hangzhou, famous for innovation, AI, and research-driven programs.",
      zh: "坐落于创新之城杭州，以人工智能、工程和科研实力著称。",
    },
  },
  {
    id: "fudan",
    name: {
      my: "Fudan University (ဖူတန်တက္ကသိုလ်)",
      en: "Fudan University",
      zh: "复旦大学 (Fudan University)",
    },
    city: { my: "ရှန်ဟိုင်း", en: "Shanghai", zh: "上海" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC / Shanghai Gov Scholarship",
    requirement: "IELTS 6.5+ / HSK 5+",
    deadline: "Mar 20, 2027",
    tuition: "23,000 - 42,000 RMB/yr",
    summary: {
      my: "ရှန်ဟိုင်းမြို့၏ ထိပ်တန်းတက္ကသိုလ်ဖြစ်ပြီး နိုင်ငံတကာဆက်ဆံရေး၊ စီးပွားရေးနှင့် ဆေးပညာဘာသာရပ်များတွင် ထင်ရှားပါသည်။",
      en: "Leading comprehensive university in Shanghai excelling in business, medicine, and global studies.",
      zh: "上海顶尖综合性大学，在商科、医学和国际关系领域领先。",
    },
  },
  {
    id: "whu",
    name: {
      my: "Wuhan University (ဝူဟန်တက္ကသိုလ်)",
      en: "Wuhan University",
      zh: "武汉大学 (Wuhan University)",
    },
    city: { my: "ဝူဟန်", en: "Wuhan", zh: "武汉" },
    degrees: ["Bachelor", "Master", "PhD"],
    languages: ["English", "Chinese"],
    scholarship: "CSC Type B / Hubei Provincial",
    requirement: "IELTS 6.0+ / HSK 4+",
    deadline: "Apr 10, 2027",
    tuition: "20,000 - 33,000 RMB/yr",
    summary: {
      my: "တရုတ်နိုင်ငံ၏ အလှပဆုံး ကျောင်းဝင်းတစ်ခုရှိပြီး ဥပဒေ၊ ဆော့ဖ်ဝဲအင်ဂျင်နီယာနှင့် စီးပွားရေးဘာသာရပ်များတွင် ထူးချွန်ပါသည်။",
      en: "Known for one of China's most scenic campuses and strong programs in law, software, and economics.",
      zh: "拥有中国最美校园之一，法学、软件工程与经济学实力突出。",
    },
  },
];

const TEXT = {
  my: {
    subtitle: "မြန်မာကျောင်းသားများအတွက် တရုတ်ပညာရေးလမ်းညွှန်",
    nav: {
      home: "ပင်မစာမျက်နှာ",
      universities: "တက္ကသိုလ်များ",
      scholarships: "ပညာသင်ဆုများ",
      guides: "လျှောက်ထားနည်းများ",
      news: "သတင်းနှင့် ကြေညာချက်များ",
    },
    heroBadge: "မြန်မာကျောင်းသားများအတွက် နိုင်ငံတကာပညာရေး",
    heroTitle: "သင့်အနာဂတ်ကို ပညာအလင်းဖြင့် ထွန်းလင်းစေပါ။",
    heroDesc:
      "တရုတ်တက္ကသိုလ်များ၊ CSC ပညာသင်ဆုများ၊ လျှောက်ထားနည်းလမ်းညွှန်များနှင့် နောက်ဆုံးရက်များကို တစ်နေရာတည်းတွင် အလွယ်တကူ ရှာဖွေလေ့လာလိုက်ပါ။",
    ctaUni: "တက္ကသိုလ်များ ရှာဖွေရန် →",
    ctaSch: "ပညာသင်ဆု ရှာဖွေရန်",
    searchPlaceholder: "တက္ကသိုလ်၊ မြို့ သို့မဟုတ် ပညာသင်ဆု ရှာဖွေပါ...",
    searchBtn: "ရှာဖွေရန်",
    quickCards: [
      { title: "တက္ကသိုလ်များ", desc: "ထိပ်တန်းတရုတ်တက္ကသိုလ်များ ရှာဖွေရန်", href: "#universities" },
      { title: "ပညာသင်ဆုများ", desc: "CSC နှင့် တက္ကသိုလ်ပညာသင်ဆုများ", href: "#scholarships" },
      { title: "လျှောက်ထားရေး လမ်းညွှန်", desc: "စာရွက်စာတမ်းနှင့် ဗီဇာအဆင့်ဆင့်", href: "#guides" },
      { title: "နောက်ဆုံးရက်များ", desc: "၂၀၂၇ ခုနှစ် လျှောက်လွှာပိတ်ရက်များ", href: "#deadlines" },
    ],
    uniTitle: "တရုတ်တက္ကသိုလ်များ ရှာဖွေရန်",
    allDegrees: "ဘွဲ့အားလုံး",
    allLangs: "ဘာသာစကားအားလုံး",
    viewDetails: "အသေးစိတ်ကြည့်ရန်",
    close: "ပိတ်မည်",
    schTitle: "အဓိက ပညာသင်ဆု အမျိုးအစားများ",
    scholarships: [
      {
        title: "CSC Scholarship (Type A)",
        tag: "သံရုံးမှတစ်ဆင့်",
        desc: "မြန်မာနိုင်ငံဆိုင်ရာ တရုတ်သံရုံးမှတစ်ဆင့် လျှောက်ထားရပြီး ကျောင်းလခ၊ အဆောင်နှင့် လစဉ်ထောက်ပံ့ကြေး အပြည့်အစုံ ပါဝင်ပါသည်။",
      },
      {
        title: "CSC Scholarship (Type B)",
        tag: "တက္ကသိုလ်တိုက်ရိုက်",
        desc: "တရုတ်တက္ကသိုလ်များသို့ တိုက်ရိုက်လျှောက်ထားရသော အစိုးရပညာသင်ဆုဖြစ်ပြီး Master နှင့် PhD ကျောင်းသားများအတွက် အထူးသင့်တော်ပါသည်။",
      },
      {
        title: "Provincial Scholarship",
        tag: "ပြည်နယ်အစိုးရ",
        desc: "ပေကျင်း၊ ရှန်ဟိုင်း၊ ကျဲ့ကျန်းနှင့် ဟူပေ့စသည့် ပြည်နယ်အစိုးရများမှ ပေးအပ်သော ကျောင်းလခကင်းလွတ်ခွင့် ပညာသင်ဆုများ။",
      },
      {
        title: "University Scholarship",
        tag: "တက္ကသိုလ်ရန်ပုံငွေ",
        desc: "တက္ကသိုလ်တစ်ခုချင်းစီမှ ထူးချွန်နိုင်ငံတကာကျောင်းသားများအတွက် သီးသန့်ပေးအပ်သော Full/Partial ပညာသင်ဆုများ။",
      },
    ],
    guideTitle: "လျှောက်ထားရေး လမ်းညွှန်အဆင့်ဆင့်",
    guides: [
      { step: "အဆင့် ၁", title: "လိုအပ်သော စာရွက်စာတမ်းများ", desc: "Passport၊ ဘွဲ့လက်မှတ်၊ အမှတ်စာရင်း၊ HSK/IELTS၊ Study Plan နှင့် ထောက်ခံစာ ၂ စောင် ပြင်ဆင်ပါ။" },
      { step: "အဆင့် ၂", title: "Notary ဘာသာပြန်ခြင်း", desc: "ပညာအရည်အချင်း လက်မှတ်များနှင့် ပြစ်မှုကင်းရှင်းကြောင်း ရဲစခန်းထောက်ခံစာကို အင်္ဂလိပ်/တရုတ် Notary ပြန်ပါ။" },
      { step: "အဆင့် ၃", title: "ဆေးစစ်ချက်နှင့် Online လျှောက်ထားခြင်း", desc: "Foreigner Physical Examination Form ဖြင့် ဆေးစစ်ပြီး Campus China နှင့် တက္ကသိုလ် Portal တွင် တင်ပါ။" },
      { step: "အဆင့် ၄", title: "Admission နှင့် ကျောင်းသားဗီဇာ", desc: "Admission Notice နှင့် JW201/JW202 ရရှိပြီးပါက တရုတ်သံရုံးတွင် X1/X2 ဗီဇာ လျှောက်ထားပါ။" },
    ],
    deadlineTitle: "နောက်ဆုံးရက်များနှင့် သတင်းကြေညာချက်များ",
    deadlines: [
      { date: "ဖေဖော်ဝါရီ ၂၀၂၇", title: "CSC Type A (တရုတ်သံရုံး) လျှောက်လွှာပိတ်ရက်" },
      { date: "မတ် ၃၁၊ ၂၀၂၇", title: "CSC Type B (တက္ကသိုလ်အများစု) နောက်ဆုံးရက်" },
      { date: "မေ ၁၅၊ ၂၀၂၇", title: "Self-Funded နှင့် University Scholarship ပိတ်ရက်" },
    ],
    news: [
      { date: "ဒီဇင်ဘာ ၂၀၂၆", title: "၂၀၂၇ စက်တင်ဘာ Intake အတွက် CSC Portal စတင်ဖွင့်လှစ်ပြီ" },
      { date: "နိုဝင်ဘာ ၂၀၂၆", title: "HSK 3.0 စနစ်သစ်နှင့် တက္ကသိုလ်ဝင်ခွင့် ဘာသာစကားသတ်မှတ်ချက်များ" },
    ],
    footerCopy: "© 2026 Scholarship Founder. မြန်မာကျောင်းသားများအတွက် ရည်ရွယ်တည်ဆောက်ထားပါသည်။",
  },
  en: {
    subtitle: "China Education Platform for Myanmar Students",
    nav: {
      home: "Home",
      universities: "Universities",
      scholarships: "Scholarships",
      guides: "Application Guides",
      news: "News & Deadlines",
    },
    heroBadge: "International Education for Myanmar Students",
    heroTitle: "Illuminate Your Future with Higher Education in China.",
    heroDesc:
      "Explore top Chinese universities, CSC scholarships, step-by-step application guides, and key deadlines in one trusted place.",
    ctaUni: "Find Universities →",
    ctaSch: "Explore Scholarships",
    searchPlaceholder: "Search universities, cities, or scholarships...",
    searchBtn: "Search",
    quickCards: [
      { title: "Universities", desc: "Browse top Chinese universities", href: "#universities" },
      { title: "Scholarships", desc: "CSC & university funding tracks", href: "#scholarships" },
      { title: "Application Guide", desc: "Documents, notary & visa steps", href: "#guides" },
      { title: "Deadlines", desc: "2027 intake closing dates", href: "#deadlines" },
    ],
    uniTitle: "Explore Chinese Universities",
    allDegrees: "All Degrees",
    allLangs: "All Languages",
    viewDetails: "View Details",
    close: "Close",
    schTitle: "Major Scholarship Tracks",
    scholarships: [
      {
        title: "CSC Scholarship (Type A)",
        tag: "Embassy Track",
        desc: "Apply via the Chinese Embassy in Myanmar. Covers full tuition, dormitory, medical insurance, and monthly stipend.",
      },
      {
        title: "CSC Scholarship (Type B)",
        tag: "University Track",
        desc: "Apply directly to designated Chinese universities. Ideal for Master's and PhD applicants with strong academic records.",
      },
      {
        title: "Provincial Scholarship",
        tag: "Regional Gov",
        desc: "Funded by Beijing, Shanghai, Zhejiang, and Hubei governments offering full or partial tuition waivers.",
      },
      {
        title: "University Scholarship",
        tag: "Institutional",
        desc: "Merit-based scholarships offered directly by individual universities for outstanding international students.",
      },
    ],
    guideTitle: "Step-by-Step Application Guide",
    guides: [
      { step: "Step 1", title: "Prepare Core Documents", desc: "Gather passport, transcripts, HSK/IELTS, study plan, and two recommendation letters." },
      { step: "Step 2", title: "Notarized Translations", desc: "Notarize your degree certificates, transcripts, and non-criminal record in English or Chinese." },
      { step: "Step 3", title: "Medical & Online Submission", desc: "Complete the Foreigner Physical Examination Form and submit on Campus China & university portals." },
      { step: "Step 4", title: "Admission & X1/X2 Visa", desc: "Receive your Admission Notice and JW201/JW202 form, then apply for your student visa at the embassy." },
    ],
    deadlineTitle: "Upcoming Deadlines & Announcements",
    deadlines: [
      { date: "Feb 2027", title: "CSC Type A (Embassy Track) Application Deadline" },
      { date: "Mar 31, 2027", title: "CSC Type B (Most Universities) Closing Date" },
      { date: "May 15, 2027", title: "Self-Funded & University Scholarship Deadline" },
    ],
    news: [
      { date: "Dec 2026", title: "CSC Portal Now Open for September 2027 Intake Applications" },
      { date: "Nov 2026", title: "Updated Language Requirements for English & Chinese-Taught Programs" },
    ],
    footerCopy: "© 2026 Scholarship Founder. Built for Myanmar students pursuing education in China.",
  },
  zh: {
    subtitle: "缅甸学生赴华留学教育指南平台",
    nav: {
      home: "首页",
      universities: "中国高校",
      scholarships: "奖学金",
      guides: "申请指南",
      news: "资讯与截止日期",
    },
    heroBadge: "面向缅甸学生的国际教育平台",
    heroTitle: "以知识之光，照亮您的赴华留学未来。",
    heroDesc: "一站式查询中国顶尖高校、CSC中国政府奖学金、申请流程指南及重要截止日期。",
    ctaUni: "查找高校 →",
    ctaSch: "浏览奖学金",
    searchPlaceholder: "搜索高校、城市或奖学金项目...",
    searchBtn: "搜索",
    quickCards: [
      { title: "中国高校", desc: "浏览中国顶尖大学目录", href: "#universities" },
      { title: "奖学金项目", desc: "CSC及高校各类奖学金", href: "#scholarships" },
      { title: "申请指南", desc: "材料公证与签证步骤", href: "#guides" },
      { title: "截止日期", desc: "2027学年申请时间表", href: "#deadlines" },
    ],
    uniTitle: "热门中国高校目录",
    allDegrees: "所有学历",
    allLangs: "所有授课语言",
    viewDetails: "查看详情",
    close: "关闭",
    schTitle: "主要奖学金类型",
    scholarships: [
      {
        title: "中国政府奖学金 (CSC A类)",
        tag: "使馆渠道",
        desc: "通过中国驻缅甸大使馆申请，涵盖学费、住宿费、医疗保险及每月生活费。",
      },
      {
        title: "中国政府奖学金 (CSC B类)",
        tag: "高校直招",
        desc: "直接向中国高校提交申请，特别适合成绩优异的硕士和博士申请者。",
      },
      {
        title: "省市政府奖学金",
        tag: "地方政府",
        desc: "由北京、上海、浙江、湖北等省市政府设立，提供全额或部分学费减免。",
      },
      {
        title: "高校校级奖学金",
        tag: "学校资助",
        desc: "各高校面向优秀国际学生设立的专项全额或半额奖学金。",
      },
    ],
    guideTitle: "留学申请步骤指南",
    guides: [
      { step: "第一步", title: "准备核心申请材料", desc: "准备护照、毕业证成绩单、HSK/雅思成绩、学习计划及两封推荐信。" },
      { step: "第二步", title: "材料公证与翻译", desc: "将学历证明、成绩单及无犯罪记录证明进行中英文公证。" },
      { step: "第三步", title: "体检与网上报名", desc: "完成《外国人体格检查表》，在国家留学基金委及高校官网提交申请。" },
      { step: "第四步", title: "录取与办理签证", desc: "收到录取通知书和JW201/JW202表后，前往使馆办理X1/X2学生签证。" },
    ],
    deadlineTitle: "重要截止日期与最新公告",
    deadlines: [
      { date: "2027年2月", title: "CSC A类（使馆渠道）申请截止" },
      { date: "2027年3月31日", title: "CSC B类（多数高校）申请截止" },
      { date: "2027年5月15日", title: "自费及校级奖学金申请截止" },
    ],
    news: [
      { date: "2026年12月", title: "2027年9月入学季 CSC 奖学金网申系统正式开放" },
      { date: "2026年11月", title: "2027学年中英文授课项目语言成绩要求汇总" },
    ],
    footerCopy: "© 2026 Scholarship Founder. 致力于服务缅甸赴华留学生。",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("my");
  const [searchQuery, setSearchQuery] = useState("");
  const [degreeFilter, setDegreeFilter] = useState<string>("All");
  const [langFilter, setLangFilter] = useState<string>("All");
  const [selectedUni, setSelectedUni] = useState<University | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("sf_lang") as Lang | null;
    if (saved && ["my", "en", "zh"].includes(saved)) {
      setLang(saved);
    }
  }, []);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("sf_lang", newLang);
  };

  const t = TEXT[lang];

  const filteredUniversities = useMemo(() => {
    return UNIVERSITIES.filter((u) => {
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        u.name.en.toLowerCase().includes(q) ||
        u.name.my.toLowerCase().includes(q) ||
        u.name.zh.toLowerCase().includes(q) ||
        u.city.en.toLowerCase().includes(q) ||
        u.city.my.toLowerCase().includes(q) ||
        u.scholarship.toLowerCase().includes(q);
      const matchesDegree =
        degreeFilter === "All" || u.degrees.includes(degreeFilter as "Bachelor" | "Master" | "PhD");
      const matchesLang =
        langFilter === "All" || u.languages.includes(langFilter as "English" | "Chinese");
      return matchesQuery && matchesDegree && matchesLang;
    });
  }, [searchQuery, degreeFilter, langFilter]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2A1B1E]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#4A121C] text-[#FAF6F0] border-b border-[#C9A24D]/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand */}
            <a href="#top" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] to-[#9A7426] flex items-center justify-center text-[#4A121C] font-bold text-lg shadow">
                SF
              </div>
              <div>
                <div className="text-lg font-bold tracking-wide text-[#E6C97A] leading-tight">
                  SCHOLARSHIP FOUNDER
                </div>
                <div className="text-xs text-[#FAF6F0]/80 leading-relaxed">{t.subtitle}</div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
              <a href="#top" className="hover:text-[#E6C97A] transition">
                {t.nav.home}
              </a>
              <a href="#universities" className="hover:text-[#E6C97A] transition">
                {t.nav.universities}
              </a>
              <a href="#scholarships" className="hover:text-[#E6C97A] transition">
                {t.nav.scholarships}
              </a>
              <a href="#guides" className="hover:text-[#E6C97A] transition">
                {t.nav.guides}
              </a>
              <a href="#deadlines" className="hover:text-[#E6C97A] transition">
                {t.nav.news}
              </a>
            </nav>

            {/* Language Switcher + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-[#330B12] rounded-full p-1 border border-[#C9A24D]/40 text-xs font-semibold">
                {(["my", "en", "zh"] as Lang[]).map((code) => (
                  <button
                    key={code}
                    onClick={() => handleLangChange(code)}
                    className={`px-2.5 py-1 rounded-full transition cursor-pointer ${
                      lang === code
                        ? "bg-[#D4AF37] text-[#330B12]"
                        : "text-[#FAF6F0]/80 hover:text-white"
                    }`}
                  >
                    {code === "my" ? "မြန်မာ" : code === "en" ? "EN" : "中文"}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md border border-[#C9A24D]/40 text-[#E6C97A]"
                aria-label="Toggle menu"
              >
                ☰
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 pt-2 border-t border-[#C9A24D]/20 flex flex-col gap-3 text-sm">
              <a href="#top" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#E6C97A]">
                {t.nav.home}
              </a>
              <a href="#universities" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#E6C97A]">
                {t.nav.universities}
              </a>
              <a href="#scholarships" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#E6C97A]">
                {t.nav.scholarships}
              </a>
              <a href="#guides" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#E6C97A]">
                {t.nav.guides}
              </a>
              <a href="#deadlines" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#E6C97A]">
                {t.nav.news}
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section (Myanmar Royal Maroon & Golden Heritage Aesthetic) */}
      <section className="relative bg-gradient-to-br from-[#4A121C] via-[#621826] to-[#3B0E17] text-[#FAF6F0] pt-14 pb-24 overflow-hidden">
        {/* Subtle Golden Glow */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#E6C97A] text-xs font-medium mb-6">
              ✦ {t.heroBadge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-snug sm:leading-tight text-white mb-5">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF6F0]/85 leading-relaxed mb-8">
              {t.heroDesc}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#universities"
                className="px-6 py-3 rounded-lg bg-[#D4AF37] hover:bg-[#C19A2B] text-[#330B12] font-semibold text-sm shadow transition"
              >
                {t.ctaUni}
              </a>
              <a
                href="#scholarships"
                className="px-6 py-3 rounded-lg border border-[#D4AF37]/70 hover:bg-[#D4AF37]/15 text-[#FAF6F0] font-semibold text-sm transition"
              >
                {t.ctaSch}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search Bar */}
      <div className="max-w-5xl mx-auto w-full px-4 -mt-9 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-[#C9A24D]/30 p-2.5 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 px-4 py-3 text-sm sm:text-base rounded-xl outline-none text-[#2A1B1E] placeholder:text-gray-400"
          />
          <a
            href="#universities"
            className="px-7 py-3 rounded-xl bg-[#1B5E5A] hover:bg-[#144946] text-white font-semibold text-sm text-center transition"
          >
            {t.searchBtn}
          </a>
        </div>
      </div>

      {/* 4 Quick Category Cards */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.quickCards.map((card, i) => (
            <a
              key={i}
              href={card.href}
              className="bg-white rounded-2xl p-6 border border-[#C9A24D]/25 shadow-sm hover:shadow-md hover:border-[#C9A24D] transition group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] border border-[#C9A24D]/30 flex items-center justify-center text-[#4A121C] font-bold mb-4 group-hover:bg-[#4A121C] group-hover:text-[#E6C97A] transition">
                0{i + 1}
              </div>
              <h3 className="font-bold text-lg text-[#4A121C] mb-1.5 leading-relaxed">
                {card.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Universities Directory */}
      <section id="universities" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="h-1 w-14 bg-[#D4AF37] rounded mb-3" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#4A121C] leading-relaxed">
              {t.uniTitle}
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#C9A24D]/40 text-sm outline-none"
            >
              <option value="All">{t.allDegrees}</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Master">Master</option>
              <option value="PhD">PhD</option>
            </select>

            <select
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-white border border-[#C9A24D]/40 text-sm outline-none"
            >
              <option value="All">{t.allLangs}</option>
              <option value="English">English</option>
              <option value="Chinese">Chinese</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUniversities.map((uni) => (
            <div
              key={uni.id}
              className="bg-white rounded-2xl p-6 border border-[#C9A24D]/25 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#FAF6F0] text-[#4A121C] text-xs font-semibold border border-[#C9A24D]/30">
                    {uni.city[lang]}
                  </span>
                  <span className="text-xs font-medium text-[#1B5E5A]">
                    Deadline: {uni.deadline}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#4A121C] mb-2 leading-relaxed">
                  {uni.name[lang]}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{uni.summary[lang]}</p>
                <div className="space-y-1.5 text-xs text-gray-700 border-t border-gray-100 pt-3 mb-5">
                  <div>
                    <span className="font-semibold">Scholarship:</span> {uni.scholarship}
                  </div>
                  <div>
                    <span className="font-semibold">Requirement:</span> {uni.requirement}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedUni(uni)}
                className="w-full py-2.5 rounded-xl bg-[#4A121C] hover:bg-[#621826] text-[#E6C97A] font-semibold text-sm transition cursor-pointer"
              >
                {t.viewDetails}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Scholarships Section */}
      <section id="scholarships" className="bg-white border-y border-[#C9A24D]/20 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-1 w-14 bg-[#D4AF37] rounded mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#4A121C] mb-8 leading-relaxed">
            {t.schTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.scholarships.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#C9A24D]/30"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#4A121C] text-[#E6C97A] text-xs font-semibold mb-3">
                  {item.tag}
                </span>
                <h3 className="text-lg font-bold text-[#4A121C] mb-2 leading-relaxed">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Guides Section */}
      <section id="guides" className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="h-1 w-14 bg-[#D4AF37] rounded mb-3" />
        <h2 className="text-2xl sm:text-3xl font-bold text-[#4A121C] mb-8 leading-relaxed">
          {t.guideTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.guides.map((g, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-[#C9A24D]/25 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1B5E5A] mb-2">
                {g.step}
              </div>
              <h3 className="text-base font-bold text-[#4A121C] mb-2 leading-relaxed">{g.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deadlines & News Section */}
      <section id="deadlines" className="bg-white border-t border-[#C9A24D]/20 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-1 w-14 bg-[#D4AF37] rounded mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#4A121C] mb-8 leading-relaxed">
            {t.deadlineTitle}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {t.deadlines.map((d, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF6F0] border border-[#C9A24D]/30"
                >
                  <span className="font-semibold text-sm text-[#2A1B1E] leading-relaxed">
                    {d.title}
                  </span>
                  <span className="shrink-0 px-3 py-1 rounded-lg bg-[#4A121C] text-[#E6C97A] text-xs font-semibold">
                    {d.date}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {t.news.map((n, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#FAF6F0] border border-[#C9A24D]/30"
                >
                  <div className="text-xs font-semibold text-[#1B5E5A] mb-1">{n.date}</div>
                  <div className="font-bold text-base text-[#4A121C] leading-relaxed">{n.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#4A121C] text-[#FAF6F0] border-t border-[#C9A24D]/40 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="text-[#E6C97A] font-semibold">{t.footerCopy}</div>
          <div className="flex items-center gap-6 text-[#FAF6F0]/80">
            <a href="#top" className="hover:text-[#E6C97A]">Facebook</a>
            <a href="#top" className="hover:text-[#E6C97A]">Telegram</a>
            <a href="mailto:info@scholarshipfounder.com" className="hover:text-[#E6C97A]">Email</a>
          </div>
        </div>
      </footer>

      {/* University Detail Modal */}
      {selectedUni && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedUni(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[#C9A24D]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-[#4A121C] mb-2 leading-relaxed">
              {selectedUni.name[lang]}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              {selectedUni.summary[lang]}
            </p>
            <div className="space-y-2 text-sm text-gray-800 bg-[#FAF6F0] p-4 rounded-xl mb-6">
              <div><strong>City:</strong> {selectedUni.city[lang]}</div>
              <div><strong>Degrees:</strong> {selectedUni.degrees.join(", ")}</div>
              <div><strong>Languages:</strong> {selectedUni.languages.join(", ")}</div>
              <div><strong>Scholarships:</strong> {selectedUni.scholarship}</div>
              <div><strong>Requirements:</strong> {selectedUni.requirement}</div>
              <div><strong>Tuition:</strong> {selectedUni.tuition}</div>
              <div><strong>Deadline:</strong> {selectedUni.deadline}</div>
            </div>
            <button
              onClick={() => setSelectedUni(null)}
              className="w-full py-2.5 rounded-xl bg-[#4A121C] text-[#E6C97A] font-semibold text-sm cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}