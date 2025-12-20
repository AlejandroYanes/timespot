import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ScreenSize } from "@/components/screen-size";
import "@/styles/globals.css";


const jb_font = JetBrains_Mono({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "TimeSpot",
  description: "Simple world clocks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jb_font.className} antialiased selection:bg-stone-700 selection:text-white`}>
        {children}
        <ScreenSize />
      </body>
    </html>
  );
}
