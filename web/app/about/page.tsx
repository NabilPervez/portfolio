// About: editorial view (AboutView), main's 2026-11-22 story.
import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import AboutView from "./AboutView";

export const metadata: Metadata = pageMeta("/about", "About: Help Desk to Agency CTO to AI Lead", "Six jobs, six lessons: from T-Mobile’s help desk to co-founder, co-owner and CTO of AOE Creative, and back to T-Mobile automating the busywork with AI.");

export default function AboutPage() {
  return <AboutView />;
}
