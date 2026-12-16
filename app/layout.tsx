import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-inter",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Favour Ajayi — Software Developer & Computer Engineer",
  description:
    "Favour Ajayi builds web applications, Flutter mobile apps, Python automation, and IoT systems that solve real-world problems. Available for freelance projects.",
  authors: [{ name: "Favour Ajayi" }],
  openGraph: {
    title: "Favour Ajayi — Software Developer & Computer Engineer",
    description:
      "Web apps, mobile apps, backend systems, and IoT solutions — built to solve real-world problems.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
