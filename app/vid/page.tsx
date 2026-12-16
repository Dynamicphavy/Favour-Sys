import type { Metadata } from "next";
import Nav from "@/components/sections_vid/Nav";
import Vid from "@/components/sections_vid/Vid";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Video Editing — Favour Ajayi | Reels, Ads & Shorts",
  description:
    "Featured edits by Favour Ajayi: Instagram reels, product ads, YouTube shorts and cinematic cuts — motion graphics, captions and color correction included.",
  openGraph: {
    title: "Video Editing — Favour Ajayi",
    description:
      "Watch featured edits: social reels, product ads, YouTube shorts and cinematic cuts.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function VideoPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Nav />
      <Vid />
      <Footer />
    </div>
  );
}
