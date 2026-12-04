import type { Metadata } from "next";
import { Noto_Sans_Myanmar, Noto_Sans_SC, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-myanmar",
});

const notoSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sc",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-en",
});

export const metadata: Metadata = {
  title: "Scholarship Founder | မြန်မာကျောင်းသားများအတွက် တရုတ်ပညာရေးလမ်းညွှန်",
  description:
    "တရုတ်တက္ကသိုလ်များ၊ CSC ပညာသင်ဆုများ၊ လျှောက်ထားနည်းများနှင့် နောက်ဆုံးရက်များကို တစ်နေရာတည်းတွင် ရှာဖွေလေ့လာပါ။",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my" className={`${notoMyanmar.variable} ${notoSC.variable} ${jakarta.variable} scroll-smooth`}>
      <body
        className="bg-[#FAF6F0] text-[#2A1B1E] antialiased"
        style={{
          fontFamily: "var(--font-myanmar), var(--font-en), var(--font-sc), sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}