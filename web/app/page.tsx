"use client";

// Editorial home (Nabil 2026-11-23): miguelrecio.es layout grammar + GSAP, carrying the
// Nabil 2026-11-23: win interest first. Why → How → What, then proof (work, AOE, apps, voices). The journey lives on /about.
// Nabil 2026-12-16 audit: story-hook hero, proof in the fold, outcomes on every row, 4 lanes, 3 AOE stats + crystal, 3-door close.
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import testimonialsData from "./data/testimonials.json";
import products from "./data/products.json";
import { bySlug, cardVisual } from "@/lib/caseStudies";
import { skillset } from "@/components/qp";
import AoeCrystal from "@/components/AoeCrystal";
import { LazyVideo } from "@/components/LazyVideo";
import { useHomeMotion } from "@/hooks/useHomeMotion";
import "./home.css";

const CONTACT = "mailto:nabilpervezgg@gmail.com";
const CALL = "mailto:nabilpervezgg@gmail.com?subject=20-minute%20call";
const RESUME = "https://nabilpervez.github.io/resume/";

const still = (slug: string) => {
  const c = bySlug(slug);
  return c ? { title: c.title, image: cardVisual(c).image } : { title: slug, image: "" };
};

// Work, ordered by client size (largest first). Three cards, then the list.
const featured = [
  { slug: "coca-cola", name: "Coca-Cola", kind: "Campaign", sector: "Gaming campaign" },
  { slug: "paramount-players", name: "Paramount", kind: "Campaign", sector: "Funny or Die · Players" },
  { slug: "redbull", name: "Red Bull", kind: "Experiential", sector: "Arcade activation" },
];
const list = [
  { slug: "lego_27", name: "LEGO", tag: "Brand", sector: "LEGO Games" },
  { slug: "call-of-duty-league", name: "Call of Duty League", tag: "Social", sector: "Activision Blizzard" },
  { slug: "overwatch-league", name: "Overwatch League", tag: "Campaign", sector: "Activision Blizzard" },
  { slug: "emea-championships", name: "Riot Games", tag: "Event", sector: "EMEA Championships" },
  { slug: "session", name: "NACON", tag: "Key art", sector: "Session: Skate Sim" },
  { slug: "one-piece-x-cloud9", name: "Cloud9 × One Piece", tag: "Brand collab", sector: "Esports × Anime" },
  { slug: "optic-gaming", name: "OpTic Gaming", tag: "Brand", sector: "Esports" },
  { slug: "evolution-championship-series", name: "EVO", tag: "Web", sector: "Fighting games" },
  { slug: "stay-plugged-in", name: "Stay Plugged In", tag: "Campaign", sector: "Brand" },
  { slug: "houston-outlaws", name: "Houston Outlaws", tag: "Award winner", sector: "Overwatch League" },
  { slug: "boston-breach", name: "Boston Breach", tag: "Brand", sector: "Call of Duty League" },
  { slug: "ellevens", name: "Ellevens", tag: "Brand", sector: "Esports" },
  { slug: "immortal-gates-of-pyre", name: "Immortal: Gates of Pyre", tag: "Product", sector: "Sunspear Games" },
];
// Outcome shown on the row: the case study's stat, else these, else the tag.
const outcome: Record<string, string> = {
  "houston-outlaws": "Award winner · 10M+",
  "immortal-gates-of-pyre": "$151K · 5× goal",
};
const rowResult = (slug: string, tag: string) => outcome[slug] ?? bySlug(slug)?.stat ?? tag;

const how = [
  { n: "01", t: "Listen.", d: "The ticket says \u201cupdate the banner.\u201d The real need is \u201cstop waiting a week for a banner.\u201d I listen until I find the one under the one.", proof: "Help desk to CTO, users first" },
  { n: "02", t: "Map the road.", d: "One plan everyone can read, cut into steps a team can finish this week.", proof: "95% milestone adherence, teams of 30" },
  { n: "03", t: "Make it run itself.", d: "Then I automate the boring part. A request form becomes a Jira ticket, then a live page. Nobody retypes a thing.", proof: "Request to live page, no retyping" },
]

// Four lanes, in Nabil's order (AI, project, product, strategy). Chips come from the full skillset.
const sk = (k: string) => skillset.find((g) => g.k === k)?.v ?? [];
const lanes = [
  { k: "AI & automation", d: "Workflows people actually use, built on the tools you already pay for.", v: [...sk("AI & automation"), "n8n", "Python"].filter((x, i, a) => a.indexOf(x) === i) },
  { k: "Project delivery", d: "Scrum that keeps a 30-person team on time, with one plan everyone can read.", v: ["Agile / Scrum", "Waterfall", "Risk management", "Go-live ownership", "UAT / QA", ...sk("Leadership")] },
  { k: "Product", d: "Idea to launch, and I can build the prototype myself.", v: ["Product management", "Roadmaps", "Scoping & SOWs", ...sk("Content & MarTech").slice(0, 4), "React", "Next.js"] },
  { k: "Strategy & brand", d: "Go-to-market for audiences that can smell an ad a mile away.", v: [...sk("Brand & marketing"), "SEO", "Google Ads"] },
];

const appPicks = ["halal-passport", "chess-roguelite", "barakaboost", "lift-more"];
const marqueeA = ["Product management", "Agile / Scrum", "AI workflow design", "Gradial", "Adobe Experience Manager", "Jira + Rovo", "RAG", "Go-to-market"];
const marqueeB = ["Riot Games", "Activision Blizzard", "LEGO", "Coca-Cola", "Red Bull", "Paramount+", "T-Mobile", "Call of Duty League"];
const aoeTop = [
  { v: "$5M+", l: "Client portfolio managed" },
  { v: "90%", l: "Client referral rate" },
  { v: "3×", l: "Best Esports Agency of the Year finalist" },
];
const clients = ["Coca-Cola", "Paramount+", "Red Bull", "LEGO", "Activision Blizzard", "Riot Games", "T-Mobile", "Call of Duty League", "Overwatch League", "NACON", "Cloud9", "OpTic Gaming", "EVO", "Houston Outlaws"];

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [proof, setProof] = useState(0);
  // Hero proof: punchy, clean quotes (Nabil 2026-12-16: not Dylan, nothing vulgar).
  const proofs = [2, 3, 7].map((id) => testimonialsData.find((t) => t.id === id)).filter(Boolean) as typeof testimonialsData;
  const voices = [2, 3, 5, 6, 8, 10].map((id) => testimonialsData.find((t) => t.id === id)).filter(Boolean) as typeof testimonialsData;
  const apps = appPicks.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;
  useHomeMotion(root);

  // Hero quote rotator with progress bars (pauses on hover)
  const paused = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => !paused.current && !document.hidden && setProof((i) => (i + 1) % proofs.length), 6500);
    return () => clearInterval(id);
  }, [proofs.length]);

  return (
    <div ref={root} className="home">
      {/* ── Hero ── */}
      <section className="h-hero wrap" aria-labelledby="h1">
        <div className="h-hero-copy">
          <h1 id="h1" className="h-display" data-lines>
            <span className="ln"><span className="li"><span className="h-strike">From &ldquo;Can we?&rdquo;</span></span></span>
            <span className="ln"><span className="li">to <span className="a-gold">&ldquo;It&rsquo;s live.&rdquo;</span></span></span>
          </h1>
          <p className="h-mono h-fade">■ Product manager · Former agency CTO · Builds with AI</p>
        </div>

        <figure className="h-portrait h-fade">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/nabil-headshot.jpg" alt="Nabil Pervez" width={800} height={1000} fetchPriority="high" />
        </figure>

        <div className="h-hero-foot">
          <div className="h-fade">
            <p className="h-lede">
              I&rsquo;m Nabil. I co-founded and co-own AOE Creative, an award-winning games agency, and ran its tech as CTO for Riot Games, LEGO, Coca-Cola and Activision Blizzard. Now I teach AI to do the busywork, so teams ship faster.
            </p>
            <div className="h-ctas">
              <a className="h-btn h-btn-ink" href={CALL}><span className="dot"><ArrowRight size={16} /></span> Book a 20-min call</a>
              <Link className="h-btn h-btn-line" href="/portfolio"><span className="dot"><ArrowUpRight size={16} /></span> See the work</Link>
            </div>
            <nav className="h-paths" aria-label="Find your way">
              <span className="h-mono">I&rsquo;m here because</span>
              <a href={RESUME} target="_blank" rel="noopener">I&rsquo;m hiring</a>
              <Link href="/speaker">I need a speaker</Link>
              <Link href="/products">I want the apps</Link>
            </nav>
          </div>

          <div className="h-proof h-fade" onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
            {proofs.map((t, i) => (
              <figure key={t.id} className={i === proof ? "on" : ""} aria-hidden={i !== proof}>
                <blockquote>&ldquo;{t.quote.split(". ")[0].replace(/\.$/, "")}.&rdquo;</blockquote>
                <figcaption className="h-mono">{t.author} — {t.role}</figcaption>
              </figure>
            ))}
            <div className="pbar">
              {proofs.map((t, i) => (
                <button key={t.id} type="button" aria-label={`Show quote ${i + 1}`} className={i === proof ? "on" : ""} onClick={() => setProof(i)}><i /></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquees (speed + skew follow scroll velocity) ── */}
      <div className="h-marquees" aria-hidden="true">
        <div className="mq" data-marquee="-1"><ul>{[...marqueeA, ...marqueeA].map((s, i) => <li key={i}>{s}<b>✦</b></li>)}</ul></div>
        <div className="mq mq-ink" data-marquee="1"><ul>{[...marqueeB, ...marqueeB].map((s, i) => <li key={i}>{s}<b>✦</b></li>)}</ul></div>
      </div>

      {/* ── Why ── */}
      <section className="h-sec wrap h-why" aria-labelledby="why-h">
        <p id="why-h" className="h-mono h-label">Why I do this</p>
        <p className="h-words a-statement" data-words>
          On the help desk I learned to hate fixing the same problem twice. My faith taught me why it matters: leave every place better than you found it.
        </p>
        <p className="h-intro h-fade">At work, the place is usually a process. So I find what repeats, make it simple, then make it run itself.</p>
      </section>

      {/* ── How (ink) ── */}
      <section className="h-ink" aria-labelledby="how-h">
        <div className="h-sec wrap">
          <header className="h-sec-head h-split">
            <div>
              <p className="h-mono h-label">How I work</p>
              <h2 id="how-h" className="h-display h-h2" data-lines>Think of me as the translator in the room.</h2>
            </div>
            <p className="h-intro h-fade">Designers, engineers and the business all speak different languages. I speak all three, and turn them into one plan people can ship.</p>
          </header>
          <ol className="h-how">
            {how.map((s) => (
              <li key={s.n} className="h-fade">
                <span className="h-display">{s.n}</span>
                <h3 className="h-display">{s.t}</h3>
                <p>{s.d}</p>
                <span className="h-mono">{s.proof}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── What (accordion) ── */}
      <section className="h-sec wrap" id="skills" aria-labelledby="skills-h">
        <header className="h-sec-head h-split">
          <div>
            <p className="h-mono h-label">What you get</p>
            <h2 id="skills-h" className="h-display h-h2" data-lines>Four jobs. One person. No handoffs.</h2>
          </div>
          <p className="h-intro h-fade">Most teams hire separately for AI, delivery, product and brand. I cover all four, so nothing gets lost between them.</p>
        </header>
        <div className="h-panels h-panels-paper">
          {lanes.map((g, i) => {
            const isOpen = open === i;
            return (
              <article key={g.k} className={`h-panel${isOpen ? " open" : ""}`}>
                <button type="button" className="h-panel-btn" aria-expanded={isOpen} aria-controls={`sk-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="h-mono">0{i + 1}</span>
                  <span className="h-display h-panel-title">{g.k}</span>
                  <span className="h-plus"><Plus size={20} /></span>
                </button>
                <div id={`sk-${i}`} className="h-panel-body" role="region">
                  <div className="h-panel-in">
                    <p className="h-what-out">{g.d}</p>
                    <ul className="h-chips">{g.v.map((x) => <li key={x} className="h-mono">{x}</li>)}</ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── Selected work ── */}
      <section className="h-sec wrap" id="work" aria-labelledby="work-h">
        <header className="h-sec-head">
          <p className="h-mono h-label">Selected work</p>
          <h2 id="work-h" className="h-display h-h2" data-lines>The biggest names in games called us.</h2>
          <p className="h-intro h-fade">Six years, one agency I co-founded and co-own, and the biggest names in games. Here&rsquo;s what moved.</p>
        </header>

        <div className="h-cards">
          {featured.map((f, i) => {
            const c = still(f.slug);
            return (
              <Link key={f.slug} href={`/portfolio/${f.slug}`} className="h-card h-fade">
                <div className="h-pix" data-reveal>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} loading="lazy" />
                  <span className="h-mono h-chip-abs">● {f.kind}</span>
                </div>
                <div className="h-card-meta">
                  <div>
                    <h3>{f.name}</h3>
                    <p className="h-mono">{f.sector} · 0{i + 1}</p>
                  </div>
                  <span className="h-arrow"><ArrowUpRight size={18} /></span>
                </div>
              </Link>
            );
          })}
        </div>

        <ul className="h-rows">
          {list.map((r) => {
            const c = still(r.slug);
            return (
              <li key={r.slug} className="h-row-li">
                <Link href={`/portfolio/${r.slug}`} className="h-row">
                  <span className="h-mono h-row-sector">{r.sector}</span>
                  <span className="h-row-title">{r.name}</span>
                  <span className="h-mono h-tag h-result">{rowResult(r.slug, r.tag)}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span className="h-row-peek" aria-hidden="true"><img src={c.image} alt="" loading="lazy" /></span>
                  <ArrowRight className="h-row-arrow" size={22} />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="h-center h-fade">
          <Link className="h-btn h-btn-ink" href="/portfolio"><span className="dot"><ArrowRight size={16} /></span> View all work</Link>
        </div>
      </section>

      {/* ── AOE (ink): stats, reel, wins ── */}
      <section className="h-ink" aria-labelledby="aoe-h">
        <div className="h-sec wrap">
          <header className="h-sec-head h-split">
            <div>
              <p className="h-mono h-label">2018 – 2024 · AOE Creative</p>
              <h2 id="aoe-h" className="h-display h-h2" data-lines>We built the agency. I was its CTO.</h2>
            </div>
            <p className="h-intro h-fade">I co-founded and co-own AOE Creative, and grew it into a multi-million-dollar, award-winning agency, running product, tech and delivery for Riot Games, Activision Blizzard, LEGO, Coca-Cola, Red Bull, Paramount+ and the Call of Duty and Overwatch leagues.</p>
          </header>
          <div className="h-aoe-stage">
            <dl className="h-aoe-stats h-aoe-3">
              {aoeTop.map((s) => (
                <div key={s.l} className="h-fade"><dd className="h-display" data-count>{s.v}</dd><dt className="h-mono">{s.l}</dt></div>
              ))}
            </dl>
            <AoeCrystal className="h-aoe-crystal" />
          </div>
          <div className="h-reel h-fade">
            <LazyVideo src="/media/home-reel.mp4" poster="/media/home-reel-poster.webp" label="AOE Creative highlight reel" className="h-reel-v" />
          </div>
        </div>
      </section>

      {/* ── After hours: apps ── */}
      <section className="h-sec wrap h-about" aria-labelledby="apps-h">
        <div>
          <p className="h-mono h-label">After hours</p>
          <h2 id="apps-h" className="h-display h-h2" data-lines>I build to think. Then I ship it.</h2>
          <p className="h-intro h-fade">Most nights I&rsquo;m building something. 35+ apps so far, from a halal food finder on Google Play to a chess roguelite. It keeps me honest as a PM: I hit every bug my users would.</p>
          <div className="h-ctas h-fade">
            <Link className="h-btn h-btn-ink" href="/products"><span className="dot"><ArrowRight size={16} /></span> See all products</Link>
            <a className="h-btn h-btn-line" href="https://github.com/NabilPervez" target="_blank" rel="noopener"><span className="dot"><ArrowUpRight size={16} /></span> GitHub</a>
          </div>
        </div>
        <ul className="h-apps">
          {apps.map((a) => (
            <li key={a.id} className="h-fade">
              <a href={a.url} target="_blank" rel="noopener">
                <span className="h-app-dot" style={{ background: a.bgColor }} aria-hidden="true" />
                <strong className="h-display">{a.title}</strong>
                <span>{a.description}</span>
                <ArrowUpRight className="h-row-arrow" size={18} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Voices ── */}
      <section className="h-sec wrap" aria-labelledby="voices-h">
        <header className="h-sec-head">
          <p className="h-mono h-label">In their words</p>
          <h2 id="voices-h" className="h-display h-h2" data-lines>Don&rsquo;t take my word for it.</h2>
        </header>
        <div className="h-voices a-voices">
          {voices.map((t) => (
            <figure key={t.id} className="h-voice h-fade">
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption><strong>{t.author}</strong><span className="h-mono">{t.role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Logos ── */}
      <section className="h-logos wrap" aria-labelledby="logos-lb">
        <p id="logos-lb" className="h-mono h-label">Trusted by</p>
        <ul>{clients.map((c) => <li key={c} className="h-fade">{c}</li>)}</ul>
      </section>

      {/* ── Close band (gold) ── */}
      <section className="h-close" aria-labelledby="close-h">
        <div className="wrap">
          <p className="h-mono h-label">Your move</p>
          <h2 id="close-h" className="h-display h-close-title" data-lines>
            <span className="ln"><span className="li">So, what are</span></span>
            <span className="ln"><span className="li">we building?</span></span>
          </h2>
          <ul className="h-doors">
            <li><a href={RESUME} target="_blank" rel="noopener"><strong>Hiring?</strong><span>Resume + a 20-min call</span><ArrowUpRight size={18} /></a></li>
            <li><Link href="/speaker"><strong>Running an event?</strong><span>Talks and speaker kit</span><ArrowRight size={18} /></Link></li>
            <li><a href="https://nabilpervezconsulting.com/" target="_blank" rel="noopener"><strong>A process to automate?</strong><span>My studio, NPC</span><ArrowUpRight size={18} /></a></li>
          </ul>
        </div>
      </section>

      <a className="h-float h-mono" href={CONTACT}>● Let&rsquo;s talk</a>
    </div>
  );
}
