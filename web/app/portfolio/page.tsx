
import { pageMeta } from "@/lib/seo";
import PortfolioContent from "@/components/portfolio/PortfolioContent";
import { Metadata } from "next";

export const metadata: Metadata = pageMeta("/portfolio", "Work: Case Studies for Riot Games, LEGO & Coca-Cola", "Gaming and esports case studies with real results: 270M+ impressions for Call of Duty League, 2.23M reach for Coca-Cola, +40% interaction for Riot Games. Led by Nabil Pervez as agency CTO.");

export default function PortfolioPage() {
    return <PortfolioContent />;
}
