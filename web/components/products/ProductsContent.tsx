"use client";

import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";
import Masonry from "@/components/Masonry";
import productsData from "../../app/data/products.json";
import {
    Heart,
    Zap,
    BookOpen,
    Star,
    Activity,
    Map,
    Loader,
    Clock,
    Calendar,
    HelpCircle,
    Link as LinkIcon,
    Calculator,
    Video,
    Utensils,
    Dumbbell,
    Refrigerator,
    Music,
    Crown,
    Spade,
    Sun,
    Code,
    Sparkles,
    Brain,
    CreditCard,
    Vote
} from "lucide-react";
import React from "react";

// Helper to map icon names to components
const IconMap: { [key: string]: React.ElementType } = {
    "Heart": Heart,
    "Zap": Zap,
    "BookOpen": BookOpen,
    "Star": Star,
    "Activity": Activity,
    "Map": Map,
    "Loader": Loader,
    "Clock": Clock,
    "Calendar": Calendar,
    "HelpCircle": HelpCircle,
    "LinkIcon": LinkIcon,
    "Calculator": Calculator,
    "Video": Video,
    Utensils, Dumbbell, Refrigerator, Music, Crown, Spade, Sun, Code, Sparkles, Brain, CreditCard, Vote
};

const SECTIONS = ["Islamic", "Productivity", "Health & Fitness", "Games", "Tools & Experiments"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

const PLAY = "https://play.google.com/store/apps/dev?id=7829300357127754405";

export default function ProductsContent() {
    // Transform data to include React Nodes for icons
    const items = productsData.map(item => {
        const IconComponent = IconMap[item.iconName] || HelpCircle;
        return {
            ...item,
            icon: <IconComponent className="w-8 h-8" />
        };
    });

    return (
        <FadeIn className="pt-32 pb-24 px-6 md:px-12 max-w-8xl mx-auto">
            <div className="mb-24">
                <span className="block text-sm font-medium tracking-[0.2em] uppercase text-gold mb-4">My Products</span>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-[0.9] mb-8">
                    SaaS & <br />
                    <span className="text-gold">Digital Tools</span>.
                </h1>
                <p className="text-xl text-secondary font-light max-w-2xl leading-relaxed">
                    Apps, games and tools I&apos;ve built and shipped, from faith and fitness to roguelites and RAG.
                </p>
                <a href={PLAY} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-g4 text-white text-[14px] font-medium hover:bg-g5 transition-colors">My apps on Google Play &rarr;</a>
            </div>

            <nav aria-label="Product categories" className="mb-16 flex flex-wrap gap-2">
                {SECTIONS.map((c) => (
                    <a key={c} href={`#${slug(c)}`} className="h-10 inline-flex items-center px-5 rounded-full border border-foreground/15 text-[14px] font-medium hover:border-gold hover:text-gold transition-colors">
                        {c} <span className="ml-2 text-secondary">{items.filter((i) => i.category === c).length}</span>
                    </a>
                ))}
            </nav>

            {SECTIONS.map((c) => {
                const group = items.filter((i) => i.category === c);
                if (!group.length) return null;
                return (
                    <section key={c} id={slug(c)} className="mb-24 scroll-mt-28">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8">
                            {c} <span className="text-gold">.</span>
                        </h2>
                        <div className="w-full">
                            <Masonry items={group} scaleOnHover={true} />
                        </div>
                    </section>
                );
            })}

            <div className="mt-24 text-center">
                <p className="text-secondary mb-8">Want to build something together?</p>
                <Link
                    href="mailto:nabilpervezconsulting@gmail.com"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-white rounded-full font-medium transition-all hover:bg-gold hover:text-white"
                >
                    Let&apos;s Talk Product
                </Link>
            </div>
        </FadeIn>
    );
}
