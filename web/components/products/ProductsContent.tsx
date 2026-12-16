"use client";

import { FadeIn } from "@/components/FadeIn";
import Link from "next/link";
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
    Vote,
    Mic,
    Headphones,
    NotebookPen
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
    Utensils, Dumbbell, Refrigerator, Music, Crown, Spade, Sun, Code, Sparkles, Brain, CreditCard, Vote, Mic, Headphones, NotebookPen
};

const SECTIONS = ["Islamic", "Productivity", "Health & Fitness", "Games", "Tools & Experiments"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

const PLAY = "https://play.google.com/store/apps/dev?id=7829300357127754405";

// Nabil 2026-12-16 audit: lead with three flagships, then the rest by group; experiments collapse into a "Lab".
// Masonry removed (cards overlapped); /apps now redirects here.
const FLAGSHIPS = ["halal-passport", "lift-more", "chess-roguelite"];

type Item = (typeof productsData)[number] & { icon: React.ReactNode };

function Card({ item, big = false }: { item: Item; big?: boolean }) {
    return (
        <a href={item.url} target="_blank" rel="noopener" className={`group flex flex-col justify-between gap-6 p-6 text-white transition-transform duration-300 hover:-translate-y-1 ${big ? "min-h-[280px] md:p-8" : "min-h-[200px]"}`} style={{ background: item.bgColor }}>
            <span className="opacity-90" aria-hidden="true">{item.icon}</span>
            <span>
                <strong className={`block font-display leading-[.95] ${big ? "text-4xl md:text-5xl" : "text-2xl"}`} style={{ textShadow: "0 1px 2px rgba(0,0,0,.25)" }}>{item.title}</strong>
                <span className="mt-3 block text-[15px] leading-snug text-white/90" style={{ textShadow: "0 1px 2px rgba(0,0,0,.3)" }}>{item.description}</span>
                <span className="mt-4 inline-flex items-center gap-1 ed-mono text-white/90">Open <span aria-hidden="true">↗</span></span>
            </span>
        </a>
    );
}

export default function ProductsContent() {
    const items: Item[] = productsData.map(item => {
        const IconComponent = IconMap[item.iconName] || HelpCircle;
        return { ...item, icon: <IconComponent className="w-8 h-8" /> };
    });
    const flagships = FLAGSHIPS.map((id) => items.find((i) => i.id === id)).filter(Boolean) as Item[];

    return (
        <FadeIn className="pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
            <div className="mb-20">
                <span className="block ed-mono ed-gold mb-4">After hours</span>
                <h1 className="text-6xl md:text-8xl font-display text-foreground leading-[0.9] mb-8">
                    I build <br />
                    <span className="ed-gold">after hours.</span>
                </h1>
                <p className="text-xl text-secondary max-w-2xl leading-relaxed">
                    35+ apps shipped. A few are on Google Play. Most are free, private, and built for my community.
                </p>
                <a href={PLAY} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 min-h-[48px] px-6 bg-foreground text-white ed-mono hover:bg-gold hover:text-foreground transition-colors">My apps on Google Play &rarr;</a>
            </div>

            <section aria-labelledby="flagships-h" className="mb-24">
                <h2 id="flagships-h" className="ed-mono ed-gold mb-6">Start here</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {flagships.map((it) => <Card key={it.id} item={it} big />)}
                </div>
            </section>

            <nav aria-label="Product categories" className="mb-16 flex flex-wrap gap-2 border-t border-black/15 pt-10">
                {SECTIONS.map((c) => (
                    <a key={c} href={`#${slug(c)}`} className="min-h-[44px] inline-flex items-center px-4 border border-black/20 ed-mono hover:border-foreground transition-colors">
                        {c === "Islamic" ? "For the Ummah" : c === "Tools & Experiments" ? "Lab" : c} <span className="ml-2 text-secondary">{items.filter((i) => i.category === c).length}</span>
                    </a>
                ))}
            </nav>

            {SECTIONS.map((c) => {
                const group = items.filter((i) => i.category === c && !FLAGSHIPS.includes(i.id));
                if (!group.length) return null;
                const title = c === "Islamic" ? "For the Ummah" : c === "Tools & Experiments" ? "Lab" : c;
                const grid = <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{group.map((it) => <Card key={it.id} item={it} />)}</div>;
                return (
                    <section key={c} id={slug(c)} className="mb-20 scroll-mt-28">
                        {c === "Tools & Experiments" ? (
                            <details>
                                <summary className="cursor-pointer list-none text-4xl md:text-5xl font-display text-foreground mb-8 min-h-[44px]">Lab: {group.length} experiments <span className="ed-mono ed-gold align-middle">+ open</span></summary>
                                {grid}
                            </details>
                        ) : (
                            <>
                                <h2 className="text-4xl md:text-5xl font-display text-foreground mb-8">{title}</h2>
                                {grid}
                            </>
                        )}
                    </section>
                );
            })}

            <div className="mt-24 border-t border-black/15 pt-16 text-center">
                <p className="ed-mono ed-gold mb-4">Your move</p>
                <p className="text-4xl md:text-6xl font-display mb-8">Want to build something together?</p>
                <a href="mailto:nabilpervezgg@gmail.com?subject=Let%27s%20build" className="inline-flex items-center min-h-[48px] px-7 bg-foreground text-white ed-mono transition-colors hover:bg-gold hover:text-foreground">Let&apos;s talk product</a>
            </div>
        </FadeIn>
    );
}
