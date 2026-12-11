import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import film from "../assets/del-vista-tour-v2.mp4.asset.json";
import poster from "../assets/del-vista-poster.jpg.asset.json";
import agentPortrait from "../assets/josh-burns.jpeg.asset.json";
import { Button } from "../components/ui/button";
import { RoomTour } from "./room-tour";
import { DAYLIGHT_FRONT_INDEX, galleryPhotoIndices, heroPhotoIndices } from "../lib/photo-selection";
import { ArrowLeft, ArrowRight, Pause, Play, Phone, Mail, ArrowUpRight } from "lucide-react";

type Pointer = { url: string };
const photoModules = import.meta.glob<Pointer>("../assets/photos/*.asset.json", { eager: true, import: "default" });
const photos = Object.keys(photoModules).sort().map((k) => {
  const label = (k.split("/").pop() ?? "").replace(/^\d+-/, "").replace(/-[a-z0-9]{4}\.jpg\.asset\.json$/, "").replace(/-/g, " ");
  return { url: photoModules[k]?.url ?? "", label: label.replace(/\b\w/g, (c) => c.toUpperCase()) };
});
const ph = (i: number) => photos[i]?.url ?? "";
export const kitchenHeroUrl = ph(24);
const galleryPhotos = galleryPhotoIndices(photos.length)
  .flatMap((i) => { const photo = photos[i]; return photo ? [photo] : []; });

const LISTING_URL = "https://homefinder.com/realestateandhomes-detail/8415-Del-Vista-Ct_Las-Vegas_NV_89113_M29645-60558";


const rooms = [
  { id: "kitchen", img: ph(24), kicker: "The Kitchen", title: "Made for gathering", body: "Custom cabinetry and floating shelves frame a quartz waterfall island. A Venetian plaster hood crowns the gas range with dual ovens, joined by two panel-ready dishwashers, a pot filler, a custom pantry and designer tile.", points: ["Quartz waterfall island", "Dual ovens & pot filler", "Two panel-ready dishwashers"] },
  { id: "lounge", img: ph(33), kicker: "The Piano Lounge", title: "A true showpiece", body: "Custom bookshelves conceal a hidden Murphy door. A Venetian plaster fireplace, a fully appointed bar and a glass-enclosed wine room make this the heart of every evening.", points: ["Hidden Murphy door", "Glass-enclosed wine room", "Full bar"] },
  { id: "media", img: ph(34), kicker: "Media Room", title: "Cinema nights at home", body: "A custom media room with a dramatic dark ceiling and rich wood floors — designed for movie nights and big games.", points: ["Custom media room", "Dramatic dark ceiling"] },
  { id: "primary", img: ph(8), kicker: "Primary Suite", title: "Quiet, sculpted calm", body: "A custom lime-wash wall and architectural acoustic paneling with integrated lighting set a serene, gallery-like mood beneath vaulted ceilings.", points: ["Lime-wash feature wall", "Lit acoustic paneling", "Custom closet with laundry"] },
  { id: "bath", img: ph(4), kicker: "Spa Bath", title: "A private wet room", body: "The spa-inspired bath centers on a luxurious wet room with a soaking tub and multi-function shower, beside double stone vanities.", points: ["Wet room with soaking tub", "Multi-function shower"] },
  { id: "office", img: ph(38), kicker: "Work & Wellness", title: "Room for every routine", body: "Multiple offices and a dedicated workout room give everyone their own space to focus, create and train.", points: ["Multiple offices", "Workout room", "Cat-6 wiring throughout"] },
  { id: "backyard", img: ph(16), kicker: "The Grounds", title: "Half an acre of open sky", body: "An expansive backyard of real grass and mature trees, a balcony, built-in barbecue and mountain views — with no rear neighbors.", points: ["0.52-acre cul-de-sac lot", "Mountain views", "Built-in barbecue"] },
  { id: "workshop", img: ph(20), kicker: "Garage & Workshop", title: "Space for every passion", body: "A four-car garage, covered RV parking, room for up to six vehicles and a separate climate-controlled workshop.", points: ["4-car garage", "Covered RV parking", "Climate-controlled workshop"] },
];

const heroSlides = heroPhotoIndices.map(ph);

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

function useAutoplay(len: number, ms: number) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % len), ms);
    return () => clearInterval(t);
  }, [playing, len, ms]);
  return { i, setI, playing, setPlaying };
}

export function PropertyPage({ version = "original" }: { version?: "original" | "v2" | "v3" | "v4" }) {
  const isV2 = version !== "original";
  const isV3 = version === "v3";
  const isV4 = version === "v4";
  useReveal();
  const hero = useAutoplay(heroSlides.length, 6000);
  const gal = useAutoplay(galleryPhotos.length, 4500);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current?.children[gal.i] as HTMLElement | undefined;
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
  }, [gal.i]);

  return (
    <main className={`${isV2 ? "property-v2 pb-24 md:pb-0" : ""} ${isV3 ? "property-v3" : ""} ${isV4 ? "property-v4" : ""} bg-background font-sans text-foreground`}>
      <nav aria-label="Compare page designs" className="sticky top-0 z-40 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-b border-border bg-background px-3 py-2 text-foreground">
        <span className="text-sm font-medium">Compare designs</span>
        <div className="flex border border-border p-1">
          <Button asChild variant="ghost" className={`h-9 min-w-20 rounded-none ${!isV2 ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-foreground"}`}>
            <Link to="/" aria-current={!isV2 ? "page" : undefined}>Original</Link>
          </Button>
          <Button asChild variant="ghost" className={`h-9 min-w-16 rounded-none ${version === "v2" ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-foreground"}`}>
            <Link to="/v2" aria-current={version === "v2" ? "page" : undefined}>V2</Link>
          </Button>
          <Button asChild variant="ghost" className={`h-9 min-w-16 rounded-none ${isV3 ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-foreground"}`}>
            <Link to="/v3" aria-current={isV3 ? "page" : undefined}>V3</Link>
          </Button>
          <Button asChild variant="ghost" className={`h-9 min-w-16 rounded-none ${isV4 ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-foreground"}`}>
            <Link to="/v4" aria-current={isV4 ? "page" : undefined}>V4</Link>
          </Button>
        </div>
      </nav>
      {/* Hero */}
      <section aria-label="Property slideshow" className="property-hero relative min-h-[660px] overflow-hidden bg-ink text-ink-foreground">
        {heroSlides.map((src, k) => (
          <div key={src} data-hero-slide={k} aria-hidden={k !== hero.i} className={`absolute inset-0 transition-opacity duration-[1800ms] motion-reduce:transition-none ${k === hero.i ? "opacity-100" : "opacity-0"}`}>
            <img src={src} alt="" fetchPriority={k === 0 ? "high" : "low"} loading={k === 0 ? "eager" : "lazy"} className={`h-full w-full object-cover ${k === hero.i ? "animate-kenburns" : ""}`} />
          </div>
        ))}
        <div className="absolute inset-0 hero-shade" />
        <nav className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-6 text-sm uppercase tracking-[0.12em] md:px-12">
          <span className="font-medium">The Del Vista Vegas</span>
          <div className="hidden gap-8 md:flex"><a href="#film">Film</a><a href="#rooms">Residence</a><a href="#gallery">Gallery</a><a href="#nevada">Nevada</a><a href="#contact">Inquire</a></div>
        </nav>
        <figure className="hero-inset absolute right-6 top-20 z-20 w-36 overflow-hidden border border-ink-foreground/70 bg-ink md:right-12 md:w-56 xl:w-64">
          <img src={ph(24)} alt="Kitchen at The Del Vista Vegas, with quartz waterfall island" loading="eager" className="aspect-[3/2] w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-ink/90 px-3 py-2 text-xs font-medium uppercase text-ink-foreground">The Kitchen</figcaption>
        </figure>
        <div className="hero-content relative z-10 flex h-full flex-col justify-end px-6 pb-8 pt-52 md:px-12 md:pt-72 md:pb-16">
          <div>
          <div>
          <p className="animate-rise text-sm font-medium uppercase tracking-[0.12em] text-accent">8415 Del Vista Court · Las Vegas, Nevada</p>
          <h1 className="animate-rise mt-4 max-w-4xl font-display text-5xl font-medium leading-[1.02] md:text-6xl xl:text-8xl" style={{ animationDelay: ".15s" }}>{isV4 ? <>The Del Vista<br /><span className="italic">Vegas.</span></> : isV3 ? <>The Del Vista <span className="italic text-accent">Vegas</span></> : "The Del Vista Vegas"}</h1>
          <p className="animate-rise mt-5 max-w-xl text-base font-normal md:text-lg" style={{ animationDelay: ".3s" }}>{isV4 ? "A design-led residence. Half an acre of open sky. Your next chapter in Las Vegas." : "A private half-acre estate, reimagined to the studs with over $400,000 of design-led renovation — in tax-friendly Nevada."}</p>
          </div>
          </div>
          <div className="animate-rise mt-6 flex flex-wrap items-center gap-3 md:mt-10 md:gap-4" style={{ animationDelay: ".45s" }}>
             <Button asChild variant="ghost" className="h-auto rounded-none bg-accent text-accent-foreground hover:bg-accent/90"><a href={isV2 ? "#rooms" : "#contact"} className="px-6 py-4 text-sm font-medium uppercase tracking-[0.08em] transition hover:opacity-90">{isV2 ? "Explore the residence" : "Schedule a private showing"}</a></Button>
            <Button asChild variant="ghost" className="h-auto rounded-none"><a href="#film" className="border border-ink-foreground/70 bg-ink/40 px-6 py-4 text-sm font-medium uppercase tracking-[0.08em] transition hover:bg-ink-foreground/10">{isV4 && <Play className="h-4 w-4" />}Watch the film</a></Button>
            <Button variant="ghost" size="icon" onClick={() => hero.setPlaying(!hero.playing)} aria-label={hero.playing ? "Pause slideshow" : "Play slideshow"} title={hero.playing ? "Pause slideshow" : "Play slideshow"} className="ml-auto h-12 w-12 border border-ink-foreground/50 bg-ink/40 text-ink-foreground">{hero.playing ? <Pause /> : <Play />}</Button>
          </div>
          {isV2 && <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/40 pt-4">
            <p className="text-sm uppercase">Offered at <span className="ml-2 text-lg font-semibold text-accent">$1,199,990</span></p>
            <div className="flex items-center gap-1" aria-label="Slideshow photos">{heroSlides.map((src, index) => <Button key={src} variant="ghost" size="icon" aria-label={`Show hero photo ${index + 1}`} aria-pressed={hero.i === index} onClick={() => hero.setI(index)} className="h-9 w-9 text-ink-foreground"><span className={`h-2.5 w-2.5 rounded-full border border-ink-foreground ${hero.i === index ? "border-accent bg-accent" : "bg-transparent"}`} /></Button>)}</div>
          </div>}
        </div>
      </section>

      {/* Stats */}
      {version === "original" ? <section aria-label="Property at a glance" className="property-facts border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-12 md:py-10">
          <dl className="facts-layout">
            <div className="facts-price reveal">
              <dt className={`text-sm ${isV3 ? "text-ink-foreground/80" : "text-muted-foreground"}`}>Offered at</dt>
              <dd className="mt-2 font-display text-5xl tabular-nums">$1,199,990</dd>
            </div>
            <div className="facts-details">
              {[["4", "Bedrooms"], ["3", "Bathrooms"], ["4,194", "Square feet"], ["0.52", "Acres"]].map(([value, label]) => (
                <div key={label} className="facts-item reveal">
                  <dt className={`text-sm ${isV3 ? "text-ink-foreground/80" : "text-muted-foreground"}`}>{label}</dt>
                  <dd className="mt-2 font-display text-4xl tabular-nums">{value}</dd>
                </div>
              ))}
            </div>
          </dl>
          <p className={`facts-note mt-5 text-xs leading-relaxed ${isV3 ? "text-ink-foreground/80" : "text-muted-foreground"}`}>Bathrooms: 1 full · 1 three-quarter · 1 half</p>
        </div>
      </section> : version === "v2" ? <section aria-label="Property at a glance" className="facts-ribbon bg-ink text-ink-foreground">
        <dl className="mx-auto max-w-7xl">
          {[["4", "Bedrooms"], ["3", "Bathrooms"], ["4,194", "Interior sq ft"], ["0.52", "Acres"], ["4", "Garage spaces"]].map(([value, label]) => <div key={label} className="reveal"><dt>{label}</dt><dd className="font-display text-accent">{value}</dd></div>)}
        </dl>
        <p className="text-center text-xs text-ink-foreground/80">Bathrooms: 1 full · 1 three-quarter · 1 half</p>
      </section> : isV3 ? <section aria-label="Property at a glance" className="facts-editorial px-6 py-12 md:px-12 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div className="reveal"><p className="text-sm text-muted-foreground">8415 Del Vista Court / The essentials</p><h2 className="mt-6 font-display text-5xl md:text-7xl">Room to live.<br /><span className="italic text-accent">Space to stay.</span></h2><p className="mt-8 text-sm text-muted-foreground">Offered at</p><p className="mt-2 font-display text-4xl">$1,199,990</p><Button asChild variant="link" className="mt-6 h-12 p-0"><a href="#rooms">See what’s inside <ArrowUpRight /></a></Button></div>
          <dl className="facts-ledger">
            {[["4", "Bedrooms"], ["3", "Bathrooms"], ["4,194", "Square feet"], ["0.52", "Acres"]].map(([value, label], index) => <div key={label} className="reveal"><dt><span className="text-xs text-muted-foreground">0{index + 1}</span>{label}</dt><dd className="font-display">{value}</dd></div>)}
            <p className="pt-4 text-xs text-muted-foreground">Bathrooms: 1 full · 1 three-quarter · 1 half</p>
          </dl>
        </div>
      </section> : <section aria-label="Property at a glance" className="facts-photo">
        <div className="facts-photo-scene relative overflow-hidden bg-ink text-ink-foreground">
          <img src={ph(33)} alt="Piano lounge and custom bookshelves at The Del Vista Vegas" loading="lazy" className="h-full w-full object-cover" />
          <div className="facts-photo-caption absolute inset-x-0 bottom-0 p-6 md:p-10"><p className="text-sm">The piano lounge</p><h2 className="mt-3 font-display text-5xl">An evening,<br /><span className="italic">well spent.</span></h2><Button asChild variant="link" className="mt-4 h-12 p-0 text-ink-foreground"><a href="#rooms">Explore the rooms <ArrowUpRight /></a></Button></div>
        </div>
        <div className="facts-photo-summary px-6 py-10 md:p-12">
          <p className="text-sm text-muted-foreground">The residence, in numbers</p><p className="mt-6 text-sm text-muted-foreground">Offered at</p><p className="mt-2 font-display text-5xl">$1,199,990</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6">{[["4", "Bedrooms"], ["3", "Bathrooms"], ["4,194", "Square feet"], ["0.52", "Acres"]].map(([value, label]) => <div key={label} className="reveal border-t border-border pt-4"><dt className="text-sm text-muted-foreground">{label}</dt><dd className="mt-2 font-display text-4xl">{value}</dd></div>)}</dl>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Bathrooms: 1 full · 1 three-quarter · 1 half</p>
        </div>
      </section>}

      {isV3 && <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
          <div><p className="text-sm font-medium uppercase text-accent">The Residence</p><h2 className="mt-4 font-display text-5xl md:text-6xl">Made for an <span className="italic text-accent">evening in.</span></h2></div>
          <div><p className="text-lg leading-relaxed text-muted-foreground">Start at the waterfall island. Discover the glass-enclosed wine room and piano lounge, then step outside to covered dining, mature trees and half an acre of open sky.</p><Button asChild variant="link" className="mt-6 h-auto p-0 text-base"><a href="#rooms">Explore room by room <ArrowRight /></a></Button></div>
        </div>
      </section>}

      {isV4 && <section className="v4-introduction px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <div className="reveal"><p className="v4-section-index text-sm text-muted-foreground">01 / The residence</p><h2 className="mt-6 font-display text-5xl md:text-6xl">Considered in<br /><span className="italic">every detail.</span></h2></div>
          <div className="reveal md:pt-10"><p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Over $400,000 in renovation brings a quartz waterfall island, a piano lounge and a glass-enclosed wine room to this 4,194-square-foot residence. Outside, mature trees and mountain views frame a half-acre cul-de-sac lot.</p><Button asChild variant="link" className="mt-6 h-12 p-0 text-base"><a href="#rooms">Discover the residence <ArrowUpRight /></a></Button></div>
        </div>
      </section>}

      {/* Film */}
      <section id="film" className="bg-ink py-16 text-ink-foreground md:py-24">
        <div className="mx-auto max-w-[1600px] px-0 md:px-8">
          <p className="reveal px-6 text-sm font-medium uppercase tracking-[0.12em] text-accent md:px-0">{isV4 ? "02 / The film" : "The Film"}</p>
          <h2 className="reveal mt-3 px-6 font-display text-5xl md:px-0 md:text-6xl">{isV4 ? <>A closer <span className="italic">look.</span></> : "Step inside The Del Vista Vegas"}</h2>
          <div className="reveal mt-10 overflow-hidden">
            <video src={film.url} poster={poster.url} controls preload="metadata" playsInline className="aspect-video w-full bg-ink" />
          </div>
          <p className="mt-4 px-6 text-sm text-ink-foreground md:px-0">Narrated tour · 82 seconds</p>
        </div>
      </section>

      {/* Rooms */}
      {isV2 ? <RoomTour rooms={rooms} /> : <section id="rooms" className="py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="reveal text-sm font-medium uppercase tracking-[0.12em] text-accent">Room by Room</p>
          <h2 className="reveal mt-3 font-display text-5xl md:text-6xl">The Residence</h2>
        </div>
        <div className="mt-20 space-y-28">
          {rooms.map((r, k) => (
            <article key={r.id} id={r.id} className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-12">
              <div className={`reveal group overflow-hidden md:col-span-7 ${k % 2 ? "md:order-2" : ""}`}>
                <img src={r.img} alt={`${r.kicker} at 8415 Del Vista Ct`} loading="lazy" width={1920} height={1080} className="aspect-[4/3] w-full object-cover transition duration-[1500ms] group-hover:scale-105" />
              </div>
              <div className="reveal md:col-span-5">
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent">0{k + 1} — {r.kicker}</p>
                <h3 className="mt-4 font-display text-4xl md:text-5xl">{r.title}</h3>
                <p className="mt-6 leading-relaxed text-muted-foreground">{r.body}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-6 text-sm">
                  {r.points.map((p) => <li key={p} className="flex gap-3"><span className="text-accent">—</span>{p}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>}

      {/* Gallery carousel */}
      <section id="gallery" className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6">
          <div><p className="text-sm font-medium uppercase tracking-[0.12em] text-accent">Gallery</p><h2 className="mt-3 font-display text-5xl">{galleryPhotos.length} photos</h2></div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" title="Previous photo" aria-label="Previous" onClick={() => gal.setI((gal.i - 1 + galleryPhotos.length) % galleryPhotos.length)} className="h-12 w-12 border border-foreground/30 hover:bg-foreground/5"><ArrowLeft /></Button>
            <Button variant="outline" size="icon" title={gal.playing ? "Pause carousel" : "Play carousel"} aria-label={gal.playing ? "Pause carousel" : "Play carousel"} onClick={() => gal.setPlaying(!gal.playing)} className="h-12 w-12 border border-foreground/30 hover:bg-foreground/5">{gal.playing ? <Pause /> : <Play />}</Button>
            <Button variant="outline" size="icon" title="Next photo" aria-label="Next" onClick={() => gal.setI((gal.i + 1) % galleryPhotos.length)} className="h-12 w-12 border border-foreground/30 hover:bg-foreground/5"><ArrowRight /></Button>
          </div>
        </div>
        <div ref={track} className="mt-10 flex snap-x gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none]">
          {galleryPhotos.map((r, k) => (
            <Button variant="ghost" key={r.url} onClick={() => gal.setI(k)} aria-label={`Show photo ${k + 1}: ${r.label}`} className={`relative block h-auto w-[88vw] shrink-0 snap-start overflow-hidden rounded-none p-0 text-left transition duration-700 md:w-[46vw] ${k === gal.i ? "opacity-100" : "opacity-85"}`}>
              <img src={r.url} alt={`${r.label} at 8415 Del Vista Ct`} loading="lazy" className={`aspect-[3/2] w-full object-cover transition duration-[2000ms] ${k === gal.i ? "scale-105" : "scale-100"}`} />
              <span className="absolute bottom-4 left-4 bg-ink/90 px-4 py-2 text-sm uppercase tracking-[0.08em] text-ink-foreground">{r.label} · {k + 1}/{galleryPhotos.length}</span>
            </Button>
          ))}
        </div>
      </section>

      {/* Why Nevada */}
      <section id="nevada" className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <p className="reveal text-sm font-medium uppercase tracking-[0.12em] text-accent">Why Las Vegas · Why Nevada</p>
          <h2 className="reveal mt-4 max-w-3xl font-display text-5xl leading-tight md:text-6xl">Keep more of what you've built.</h2>
          <p className="reveal mt-6 max-w-2xl text-lg font-normal">Executives, founders and investors keep moving to Nevada for the same reasons: some of the friendliest tax laws in the country, a world-class city, and wide-open desert scenery minutes from home.</p>
          <div className="mt-16 grid gap-px bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["0%", "State personal income tax", "Nevada levies no state tax on wages, salaries or investment income."],
              ["$0", "Estate & inheritance tax", "Nevada has no state estate tax and no inheritance tax."],
              ["0%", "Corporate income tax", "No state corporate or franchise income tax — a long-standing draw for business owners."],
              ["Minutes", "To Harry Reid International", "Nonstop flights worldwide, plus private aviation at Henderson Executive Airport."],
              ["World-class", "Dining, sports & entertainment", "The Raiders at Allegiant Stadium, the Golden Knights, the Sphere and celebrated chef-driven restaurants."],
              ["Outdoors", "Red Rock Canyon & golf", "Southwest Las Vegas sits close to Red Rock Canyon's trails and a wealth of championship golf."],
            ].map(([v, t, d]) => (
              <div key={t} className="reveal bg-ink p-8">
                <div className="font-display text-5xl text-accent">{v}</div>
                <div className="mt-3 text-sm uppercase tracking-[0.1em]">{t}</div>
                <p className="mt-3 text-base leading-relaxed text-ink-foreground">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-foreground/90">Tax information is general and not tax or legal advice; consult a qualified advisor about your situation.</p>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="reveal font-display text-5xl">Property highlights</h2>
          <img src={ph(DAYLIGHT_FRONT_INDEX)} alt="Front of The Del Vista Vegas in daylight" loading="lazy" className="reveal mt-10 aspect-[16/9] w-full object-cover" />
          <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 md:grid-cols-4">
            {[["Built", "1994, renovated ~2 years ago"], ["Renovation", "$400,000+ to the studs"], ["Parking", "4-car garage + covered RV, up to 6 vehicles"], ["Lot", "22,651 sq ft cul-de-sac, no rear neighbors"], ["Layout", "Two-story, tri-level"], ["Tech", "Cat-6 wiring, central vacuum"], ["HOA", "$100 semiannually, includes water"], ["MLS #", "2821688"]].map(([k, v]) => (
              <div key={k} className="reveal bg-background p-6"><div className="text-sm uppercase tracking-[0.1em] text-muted-foreground">{k}</div><div className="mt-2 font-display text-xl">{v}</div></div>
            ))}
          </div>
          <p className="reveal mt-12 max-w-3xl text-muted-foreground">Ideally located in southwest Las Vegas with convenient access to golf, shopping, dining and the best of the city — a turnkey residence delivering luxury, privacy and functionality in equal measure.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border bg-secondary py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <img src={agentPortrait.url} alt="Josh Burns, listing agent with The Brokerage A RE Firm" loading="lazy" width={427} height={640} className="reveal mx-auto aspect-[3/4] w-full max-w-sm object-cover object-top" />
          <div className="reveal">
            <p className="text-sm font-medium uppercase tracking-[0.12em] text-accent">Your private showing</p>
            <h2 className="mt-4 font-display text-5xl md:text-6xl">Meet Josh Burns</h2>
            <p className="mt-4 text-lg font-medium">Listing agent · The Brokerage A RE Firm</p>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">Explore The Del Vista Vegas with the agent representing this exceptional residence. Contact Josh directly to arrange your private showing.</p>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Button asChild size="lg" className="h-auto rounded-none bg-accent px-6 py-4 text-accent-foreground hover:bg-accent/90"><a href="tel:+17024663278"><Phone /> (702) 466-3278</a></Button>
              <Button asChild variant="link" className="h-auto max-w-full justify-start whitespace-normal p-0 text-base"><a href="mailto:joshsellsvegas@gmail.com"><Mail /> joshsellsvegas@gmail.com</a></Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Nevada license #BS.0145082.LLC</p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 border-t border-border pt-6">
              <Button asChild variant="link" className="h-auto whitespace-normal p-0"><a href={LISTING_URL} target="_blank" rel="noopener noreferrer">View official property listing <ArrowUpRight /></a></Button>
              <Button asChild variant="link" className="h-auto p-0"><a href="https://thebrokerage.vegas/find-an-agent/" target="_blank" rel="noopener noreferrer">Brokerage profile <ArrowUpRight /></a></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Legal */}
      <footer className="bg-ink px-6 py-10 text-sm leading-relaxed text-ink-foreground/90">
        <div className="mx-auto max-w-5xl space-y-3">
          <p className="flex items-center gap-2 font-medium text-ink-foreground"><span aria-hidden className="inline-flex h-6 w-6 items-center justify-center border border-ink-foreground/60">⌂</span>Equal Housing Opportunity</p>
          <p>We are pledged to the letter and spirit of the U.S. Fair Housing Act and Nevada fair housing law. This property is offered without regard to race, color, religion, sex, disability, familial status, national origin, sexual orientation, gender identity or expression, ancestry, or any other protected class.</p>
          <p>Listing courtesy of The Brokerage A RE Firm · MLS #2821688. Photos are of the actual property.</p>
          <p>Information deemed reliable but not guaranteed and should be independently verified. Price, availability and details are subject to change without notice. Square footage and lot size are approximate. This is not an offer where prohibited.</p>
        </div>
      </footer>
      {isV2 && <nav aria-label="Quick property navigation" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-ink-foreground/30 bg-ink px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] text-ink-foreground md:hidden">
        <Button asChild variant="ghost" className="h-12 rounded-none border border-ink-foreground/50 text-ink-foreground hover:bg-ink-foreground/10"><a href="#rooms">Explore rooms</a></Button>
        <Button asChild variant="ghost" className="h-12 rounded-none bg-accent text-accent-foreground hover:bg-accent/90"><a href="#contact">Private showing</a></Button>
      </nav>}
    </main>
  );
}
