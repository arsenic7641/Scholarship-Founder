import { cities, tr, universities } from "./catalog";

export type CatalogPhotoId = keyof typeof cities | keyof typeof universities;

export const photoCreditsLabel = tr("ဓာတ်ပုံ ရင်းမြစ်များ", "Photo credits", "图片来源");

type PhotoCredit = { source: string; artist: string; license: string; licenseUrl?: string };

export const catalogPhotos: Record<CatalogPhotoId, PhotoCredit> = {
  beijing: {
    source: "https://commons.wikimedia.org/wiki/File:Views_of_the_Forbidden_City_from_Jingshan_Park_1.jpg",
    artist: "EditQ",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
  },
  shanghai: {
    source: "https://commons.wikimedia.org/wiki/File:The_Bund_2.jpg",
    artist: "钉钉",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
  },
  wuhan: {
    source: "https://commons.wikimedia.org/wiki/File:CN_-_Hubei_-_Wuhan_-_Kranichpagode.jpg",
    artist: "MonsieurRoi",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  hangzhou: {
    source: "https://commons.wikimedia.org/wiki/File:West_Lake,_Hangzhou_2025.jpg",
    artist: "Takashishin",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0"
  },
  kunming: {
    source: "https://commons.wikimedia.org/wiki/File:Cuihu_panorama.jpg",
    artist: "RoyalCathayan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
  },
  hust: {
    source: "https://commons.wikimedia.org/wiki/File:Gate_HUST.jpg",
    artist: "Aronchen",
    license: "Public domain"
  },
  whu: {
    source: "https://commons.wikimedia.org/wiki/File:Wuhan_University_Sakura_Castle.jpg",
    artist: "Howchou",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0"
  },
  tsinghua: {
    source: "https://commons.wikimedia.org/wiki/File:TsinghuaUniversityGate.JPG",
    artist: "Sammy312 (credited on Commons)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  fudan: {
    source: "https://commons.wikimedia.org/wiki/File:Fudan-xianghuitang.jpg",
    artist: "Whw (attributed on Commons)",
    license: "Public domain"
  },
  zhejiang: {
    source: "https://commons.wikimedia.org/wiki/File:Yuquan_campus_4.jpg",
    artist: "Peter Potrowl",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0"
  },
  yunnan: {
    source: "https://commons.wikimedia.org/wiki/File:Huize_Hall_-_Yunnan_University_-_DSC01836_cropped.jpg",
    artist: "Daderot",
    license: "Public domain"
  },
  whut: {
    source: "https://commons.wikimedia.org/wiki/File:WHUT_IMG_20141029_170200.jpg",
    artist: "Geographyinitiative",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
  },
  cug: {
    source: "https://commons.wikimedia.org/wiki/File:Cug_01.jpg",
    artist: "Zhangmoon618",
    license: "Public domain"
  },
  ccnu: {
    source: "https://commons.wikimedia.org/wiki/File:Central_China_Normal_University_01.jpg",
    artist: "Doraemon.tvb",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  hzau: {
    source: "https://commons.wikimedia.org/wiki/File:Shaw_Memory_Building_At_The_Huazhong_Agricultural_University.JPG",
    artist: "Cuddlebear",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  zuel: {
    source: "https://commons.wikimedia.org/wiki/File:The_South_Lake_Campus_of_Zhongnan_University_of_Econo.jpg",
    artist: "YASUNARI257",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
  },
  wtu: {
    source: "https://commons.wikimedia.org/wiki/File:The_West_Gate_of_Wuhan_Textile_University%EF%BC%88South_Lake_Campus%EF%BC%89.jpg",
    artist: "Zhangmoon618",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  wit: {
    source: "https://commons.wikimedia.org/wiki/File:Wuhan_Institute_Of_Technology_-_Liufang_Campus_entrance-MMR.JPG",
    artist: "Rand-wi",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  },
  hubu: {
    source: "https://commons.wikimedia.org/wiki/File:Hubei_University_Gate.jpg",
    artist: "Fxqf",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
  }
};
