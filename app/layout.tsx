import type { Metadata } from "next";
import "@fontsource/noto-sans-myanmar/400.css";
import "@fontsource/noto-sans-myanmar/600.css";
import "@fontsource/noto-sans-myanmar/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AALOKA | အာလောက",
  description: "တရုတ်နိုင်ငံတွင် ပညာသင်လိုသော မြန်မာကျောင်းသားများအတွက် ပညာရေးလမ်းညွှန်။",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="my"><body>{children}</body></html>;
}
