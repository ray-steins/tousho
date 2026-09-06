import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Tooltip } from "radix-ui";

import "@/styles/global.scss";
import "@/styles/tokens.scss";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Tousho",
  description: "A default starter template by [ STEINS REI ]",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <Tooltip.Provider
          delayDuration={400}
        >
          { children }
        </Tooltip.Provider>
      </body>
    </html>
  );
}
