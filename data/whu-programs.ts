import { tr } from "./catalog";
import type { ProfileProgram } from "./university-profiles";

const undergraduateGuide = "https://admission.whu.edu.cn/info/1121/6192.htm";
const youthOfExcellenceGuide = "https://sie.whu.edu.cn/info/1251/22101.htm";
const youthOfExcellence = tr(
  "တရုတ်အစိုးရ Youth of Excellence ပညာသင်ဆု",
  "Chinese Government Scholarship · Youth of Excellence",
  "中国政府来华留学卓越奖学金",
);

// Programs named in the public 2027 guides. The full lists are separate attachments.
export const whuPrograms: ProfileProgram[] = [
  {
    name: { en: "Chinese Language", zh: "汉语言" },
    degree: "bachelor",
    language: "chinese",
    year: 2027,
    source: undergraduateGuide,
  },
  {
    name: { en: "Geospatial Information Science (Photogrammetry and Remote Sensing)", zh: "地球空间信息科学（摄影测量与遥感方向）" },
    degree: "master",
    language: "english",
    year: 2027,
    years: 2,
    source: youthOfExcellenceGuide,
    admissionTrack: youthOfExcellence,
  },
  {
    name: { en: "Public Health (MPH)", zh: "公共卫生" },
    degree: "master",
    language: "english",
    year: 2027,
    years: 2,
    source: youthOfExcellenceGuide,
    admissionTrack: youthOfExcellence,
  },
  {
    name: { en: "Clinical Medicine", zh: "临床医学" },
    degree: "master",
    language: "english",
    year: 2027,
    source: "https://admission.whu.edu.cn/info/1251/6032.htm",
    category: "medical",
    admissionTrack: tr(
      "တရုတ်အစိုးရ Type B ဘွဲ့လွန်ပညာသင်ဆု",
      "Chinese Government Scholarship · High-Level Graduate Program (Type B)",
      "中国政府奖学金高水平研究生项目（B类）",
    ),
  },
];
