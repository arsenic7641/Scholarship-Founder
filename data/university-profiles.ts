import { hustPrograms } from "./hust-programs";
import { whuPrograms } from "./whu-programs";
import { tr, type Language, type Translation } from "./catalog";
import { wuhanProfiles } from "./wuhan-2027-programs";

export type ProfileProgram = {
  name: { en: string; zh: string };
  degree: "bachelor" | "master" | "doctorate";
  language: "english" | "chinese";
  year: number;
  years?: number;
  tuition?: number;
  source: string;
  category?: "medical";
  department?: { en: string; zh: string };
  admissionTrack?: Translation;
};

export type UniversityProfile = {
  emblem?: string;
  cropWordmark?: boolean;
  catalog: string;
  graduateCatalog?: string;
  links?: { href: string; label: Translation }[];
  coverage?: Translation;
  programs: ProfileProgram[];
};

export const universityProfiles: Record<"hust" | "whu" | keyof typeof wuhanProfiles, UniversityProfile> = {
  hust: {
    emblem: "/universities/hust-official-color.png",
    cropWordmark: true,
    catalog: "https://iso.hust.edu.cn/Programs/Overview.htm",
    coverage: tr(
      "၂၀၂၇ ဘွဲ့ကြို၊ တရုတ်နှင့် အင်္ဂလိပ်ဘာသာသင် ဘွဲ့လွန်၊ Tongji ဆေးဘက်ဘွဲ့လွန်သင်တန်းများ။",
      "2027 international undergraduate, Chinese- and English-medium graduate, and Tongji medical graduate programs.",
      "2027 年国际本科、中英文授课研究生及同济医学研究生专业。",
    ),
    programs: hustPrograms,
  },
  whu: {
    emblem: "/universities/whu-official-emblem.png",
    catalog: "https://admission.whu.edu.cn/info/1121/6192.htm",
    graduateCatalog: "https://admission.whu.edu.cn/info/1131/6202.htm",
    coverage: tr(
      "၂၀၂၇ တရားဝင်ကြေညာချက်တွေမှာ အတည်ပြုနိုင်တဲ့ သင်တန်းတွေကို ပြထားပါတယ်။ စာရင်းအပြည့်အစုံကို ဝင်ခွင့်လမ်းညွှန်ရဲ့ ပူးတွဲဖိုင်တွေမှာ ကြည့်နိုင်ပါတယ်။",
      "These programs are confirmed in Wuhan University’s public 2027 notices. The admissions guides link to the full catalog attachments.",
      "此处展示武汉大学 2027 年公开招生公告中已核实的专业。完整目录请查阅招生简章附件。",
    ),
    programs: whuPrograms,
  },
  ...wuhanProfiles,
};

export type UniversityProfileId = keyof typeof universityProfiles;

export function isUniversityProfileId(id: string): id is UniversityProfileId {
  return Object.hasOwn(universityProfiles, id);
}

export function universityProfileUrl(
  id: UniversityProfileId,
  locale: Language,
  program?: Partial<Pick<ProfileProgram, "degree" | "language" | "year">> & { major?: string },
  fromSearch?: string,
): string {
  const params = new URLSearchParams();
  if (locale !== "my") params.set("lang", locale);
  if (program?.degree) params.set("degree", program.degree);
  if (program?.language) params.set("language", program.language);
  if (program?.year && program.year > 0) params.set("year", String(program.year));
  if (program?.major) params.set("major", program.major);
  if (fromSearch) params.set("fromSearch", fromSearch);
  return `/universities/${id}${params.size ? `?${params}` : ""}`;
}
