"use client";

import Link from "next/link";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { caseStudies, TAGS, cardVisual, type Tag } from "@/lib/caseStudies";
import { LazyVideo } from "@/components/LazyVideo";
import { useState } from "react";
import GridMotion from "@/components/GridMotion";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function PortfolioContent() {
    const [filter, setFilter] = useState<Tag | "All">("All");
    const all = caseStudies.map(p => ({
        slug: p.slug,
        title: p.title,
        category: p.client.toLowerCase() === p.title.toLowerCase() ? p.tags.join(" · ") : p.client,
        tags: p.tags,
        ...cardVisual(p),
        stat: p.stat,
    }));
    const projects = filter === "All" ? all : all.filter(p => p.tags.includes(filter));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-background"
        >
            {/* GridMotion Hero */}
            <div className="w-full h-[60vh] md:h-[80vh] relative mb-24 overflow-hidden">
                <GridMotion items={all.map(p => p.image).filter(Boolean)} gradientColor="#111111" />
                <div className="absolute inset-0 z-[5] bg-[#111111]/45 pointer-events-none" aria-hidden="true" />
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
                    <p className="ed-mono text-gold mb-4 drop-shadow">Selected work · 2018 – now</p>
                    <h1 className="text-7xl md:text-[10rem] leading-[.9] font-display font-bold text-white text-center drop-shadow-2xl">
                        Portfolio
                    </h1>
                </div>
            </div>

            <div id="work" className="w-full px-4 md:px-8 pb-24 max-w-[1920px] mx-auto scroll-mt-24">

                {/* Header with Behance Button */}
                <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12 px-4 md:px-0 border-t border-black/15 pt-10">
                    <div className="max-w-3xl">
                        <span className="block ed-mono ed-gold mb-4">The work</span>
                        <h2 className="text-5xl md:text-7xl leading-[.92] font-display text-foreground">Big names. Real numbers.</h2>
                        <p className="mt-5 text-lg text-secondary max-w-2xl">Campaigns, brands and products for Riot Games, Activision Blizzard, LEGO and Coca-Cola. Each one starts with what it moved.</p>
                    </div>
                    <Link
                        href="https://www.behance.net/aoecreative"
                        target="_blank"
                        className="inline-flex items-center gap-2 ed-mono ed-gold underline underline-offset-4 decoration-1 hover:text-foreground min-h-[44px] group"
                    >
                        More on Behance <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2 mb-10 px-4 md:px-0" role="group" aria-label="Filter projects">
                    {(["All", ...TAGS] as const).map(t => (
                        <button key={t} onClick={() => setFilter(t)} aria-pressed={filter === t}
                            className={`ed-mono px-4 min-h-[44px] border transition-colors ${filter === t ? "bg-foreground text-white border-foreground" : "border-black/20 hover:border-foreground"}`}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Grid - 2 Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                    {projects.map((project) => (
                        <Link href={`/portfolio/${project.slug}`} key={project.slug} className="group flex flex-col w-full bg-foreground">
                        <div className="relative h-[42vh] min-h-[320px] overflow-hidden bg-[#1B1B1B]">
{project.video ? (
                                <LazyVideo src={project.video} poster={project.image} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                            ) : (
                            <ImageWithFallback
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            )}
                        </div>
                        {/* Ink plate: result first, client second (never text on top of the image) */}
                        <div className="flex items-end justify-between gap-6 p-6 md:p-8 text-white">
                            <div className="min-w-0">
                                <p className="ed-mono text-gold mb-2 truncate">{project.category}</p>
                                <h3 className="text-3xl md:text-4xl font-display text-white leading-[.95]">{project.title}</h3>
                            </div>
                            {project.stat && (
                                <p className="font-display text-gold text-3xl md:text-5xl leading-none text-right shrink-0 max-w-[50%]">{project.stat.split(" ")[0]}<span className="block ed-mono text-white/70 mt-2 !text-[11px]">{project.stat.split(" ").slice(1).join(" ")}</span></p>
                            )}
                        </div>
                        </Link>
                    ))}
                </div>

                {/* Footer Call to Action */}
                <div className="mt-32 pt-24 border-t border-black/15 text-center">
                    <p className="ed-mono ed-gold mb-4">Your move</p>
                    <h2 className="text-5xl md:text-7xl leading-[.92] font-display mb-10">
                        Want this kind of result on your team?
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        <a href="mailto:nabilpervezgg@gmail.com?subject=20-minute%20call" className="ed-mono inline-flex items-center min-h-[48px] px-7 bg-foreground text-white hover:bg-gold hover:text-foreground transition-colors">Book a 20-min call</a>
                        <a href="https://nabilpervez.github.io/resume/" target="_blank" rel="noopener" className="ed-mono inline-flex items-center min-h-[48px] px-7 border border-foreground hover:bg-gold hover:border-gold transition-colors">Get the resume</a>
                        <a href="https://nabilpervezconsulting.com/" target="_blank" rel="noopener" className="ed-mono inline-flex items-center min-h-[48px] px-7 border border-foreground hover:bg-gold hover:border-gold transition-colors">Client project? NPC ↗</a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
