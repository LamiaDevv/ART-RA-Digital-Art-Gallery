import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { works, ARTIST } from "@/lib/works";
import { Button } from "@/components/ui/button";

const byslug = (x: string) => works.find((w) => w.slug === x)?.src ?? "";
const cat = { url: byslug("passenger") };
const still = { url: byslug("still-life-blue-jug") };
const figure = { url: byslug("walking-pink") };
const floral = { url: byslug("night-garden") };
const dunes = { url: byslug("desert-dusk") };
const jasmine = { url: byslug("jasmine") };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LAMIA ALSHAMMARI — An exhibition in motion" },
      { name: "description", content: "A digital gallery you walk through. Original paintings, hung on a virtual wall." },
      { property: "og:title", content: "LAMIA ALSHAMMARI — An exhibition in motion" },
      { property: "og:description", content: "A digital gallery you walk through." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const H = 640; // room height
const D = 2600; // room depth

function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / total)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [ref]);
  return p;
}

function Frame({ src, w, h, light = true }: { src: string; w: number; h: number; light?: boolean }) {
  return (
    <div className="relative" style={{ width: w, height: h }}>
      {light && <div className="gallery-spot" />}
      <div className="h-full w-full border-[10px] border-frame bg-frame shadow-2xl">
        <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
      </div>
    </div>
  );
}

function Gallery() {
  const [W, setW] = useState(1100);
  useEffect(() => {
    const f = () => setW(window.innerWidth < 768 ? 560 : 1100);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);
  const mobile = W < 1100;
  const ref = useRef<HTMLElement>(null);
  const p = useScrollProgress(ref);
  const walk = Math.min(1, p / 0.8);
  const ease = walk * walk * (3 - 2 * walk);
  const z = 320 + ease * (D - 700);
  const end = Math.max(0, (p - 0.8) / 0.2);

  const side = (x: "l" | "r", depth: number, src: string, w: number, h: number) => (
    <div
      key={x + depth}
      className="absolute left-1/2 top-1/2"
      style={{
        transform: `translate(-50%,-50%) translate3d(${x === "l" ? -W / 2 + 1 : W / 2 - 1}px, -30px, ${-depth}px) rotateY(${x === "l" ? 90 : -90}deg)`,
      }}
    >
      <Frame src={src} w={w} h={h} />
    </div>
  );

  return (
    <section ref={ref} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-wall">
        <div className="absolute inset-0" style={{ perspective: mobile ? "420px" : "700px", perspectiveOrigin: "50% 45%" }}>
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: `translateZ(${z}px)` }}>
            {/* floor */}
            <div className="gallery-floor absolute left-1/2 top-1/2" style={{ width: W, height: D, transform: `translate(-50%,-50%) translate3d(0, ${H / 2}px, ${-D / 2}px) rotateX(90deg)` }} />
            {/* ceiling */}
            <div className="absolute left-1/2 top-1/2 bg-ceiling" style={{ width: W, height: D, transform: `translate(-50%,-50%) translate3d(0, ${-H / 2}px, ${-D / 2}px) rotateX(-90deg)` }} />
            {/* walls */}
            <div className="gallery-wall absolute left-1/2 top-1/2" style={{ width: D, height: H, transform: `translate(-50%,-50%) translate3d(${-W / 2}px, 0, ${-D / 2}px) rotateY(90deg)` }} />
            <div className="gallery-wall absolute left-1/2 top-1/2" style={{ width: D, height: H, transform: `translate(-50%,-50%) translate3d(${W / 2}px, 0, ${-D / 2}px) rotateY(-90deg)` }} />
            <div className="gallery-wall absolute left-1/2 top-1/2 flex items-center justify-center" style={{ width: W, height: H, transform: `translate(-50%,-50%) translateZ(${-D}px)` }}>
              <Frame src={cat.url} w={mobile ? 300 : 420} h={mobile ? 225 : 315} />
            </div>
            {side("l", 450, floral.url, 360, 270)}
            {side("r", 800, still.url, 240, 320)}
            {side("l", 1200, figure.url, 240, 320)}
            {side("r", 1550, dunes.url, 360, 270)}
            {side("l", 1950, jasmine.url, 240, 320)}
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end p-8 md:p-14" style={{ opacity: 1 - p * 8 }}>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-wall-foreground/70">{ARTIST} · Room One</p>
          <h1 className="font-display text-5xl leading-[0.95] text-wall-foreground sm:text-6xl md:text-8xl">An exhibition<br />in motion.</h1>
          <p className="mt-6 text-sm text-wall-foreground/70">Scroll to walk in ↓</p>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background" style={{ opacity: end }}>
          <h2 className="font-display text-4xl text-foreground md:text-7xl" style={{ transform: `translateY(${(1 - end) * 30}px)` }}>End of Gallery</h2>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <header className="gallery-header fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 mix-blend-difference text-ink-foreground md:px-10 md:py-5">
        <span className="font-display text-base md:text-xl">{ARTIST}</span>
        <nav className="flex gap-4 text-[10px] uppercase tracking-[0.2em] md:gap-6 md:text-xs" aria-label="Gallery navigation">
          <a href="#artist">Artist</a>
          <a href="#works">Works</a>
          <a href="#visit">Visit</a>
        </nav>
      </header>

      <Gallery />

      <section id="about" className="flex min-h-screen items-center justify-center px-6 py-32">
        <div className="max-w-2xl text-center">
          <div className="mx-auto mb-10 h-px w-16 bg-foreground/30" />
          <h2 className="font-display text-5xl md:text-6xl">The room is part of the work.</h2>
          <p className="mx-auto mt-8 max-w-lg text-muted-foreground leading-relaxed">
            This exhibition is constructed to suspend your idea of a screen. Walls appear at the edge of vision,
            light falls where it should, and a single painting gradually becomes the entire frame. The gallery is
            not a backdrop — it is the measure of distance, anticipation and attention.
          </p>
        </div>
      </section>

      <section id="artist" className="bg-secondary px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr] md:items-center">
          <img src={jasmine.url} alt="Jasmine by LAMIA ALSHAMMARI" loading="lazy" className="w-full border-[10px] border-frame shadow-2xl" />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">The artist</p>
            <h2 className="artist-name mt-4 font-display text-5xl md:text-7xl">{ARTIST}</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A gallery named for LAMIA ALSHAMMARI, bringing together colour, quiet moments and imagined worlds.
              This opening collection travels from a vibrant night garden to rose-gold dunes and the stillness of jasmine.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every painting in this gallery comes with its story — where it started, how it was made and what it still means.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-foreground/15 pt-6">
              <div><p className="font-display text-4xl">{works.length}</p><p className="text-xs text-muted-foreground">Works on view</p></div>
              <div><p className="font-display text-4xl">3</p><p className="text-xs text-muted-foreground">Mediums</p></div>
              <div><p className="font-display text-4xl">2026</p><p className="text-xs text-muted-foreground">Current season</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="works" className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 pt-24 md:px-10">
          <p className="text-xs uppercase tracking-[0.3em] text-ink-foreground/50">The collection</p>
          <h2 className="mt-4 font-display text-5xl md:text-7xl">Every painting has a story.</h2>
        </div>
        {works.map((w, i) => (
          <article key={w.slug} className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:min-h-[85vh] md:grid-cols-2 md:gap-12 md:px-10">
            <div className={i % 2 ? "md:order-2" : ""}>
              <p className="text-xs uppercase tracking-[0.3em] text-ink-foreground/50">Work {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-display text-4xl md:text-6xl">{w.title}, <span className="italic text-ink-foreground/60">{w.year}</span></h3>
              <p className="mt-6 max-w-md leading-relaxed text-ink-foreground/70">{w.note}</p>
              <blockquote className="mt-6 max-w-md border-l border-ink-foreground/30 pl-4 font-display text-xl italic text-ink-foreground/85">“{w.quote}”</blockquote>
              <dl className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-ink-foreground/15 pt-6 text-sm">
                <div><dt className="text-ink-foreground/50">Medium</dt><dd className="mt-1">{w.medium}</dd></div>
                <div><dt className="text-ink-foreground/50">Size</dt><dd className="mt-1">{w.size}</dd></div>
              </dl>
              <Link to="/works/$slug" params={{ slug: w.slug }} className="mt-8 inline-block border-b border-ink-foreground pb-1 text-sm uppercase tracking-[0.2em]">Read the story →</Link>
            </div>
            <Link to="/works/$slug" params={{ slug: w.slug }}>
              <img src={w.src} alt={w.title} loading="lazy" className="w-full border-[12px] border-frame shadow-2xl transition-transform duration-700 hover:scale-[1.02]" />
            </Link>
          </article>
        ))}
      </section>

      <section className="px-6 py-28 text-center md:py-40">
        <p className="mx-auto max-w-3xl font-display text-3xl italic leading-snug md:text-5xl">“I don't paint what I see. I paint what stays with me after I close my eyes.”</p>
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">A thought from the gallery</p>
      </section>

      <section className="bg-secondary px-6 py-24 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">The process</p>
          <h2 className="mt-4 font-display text-4xl md:text-6xl">From memory to canvas.</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4">
            {[["Remember", "Each work begins with a moment — a scent, a place, a face."], ["Sketch", "Quick drawings catch the movement before it disappears."], ["Layer", "Paint is built up, scraped back and built again, sometimes for weeks."], ["Let go", "A painting is finished when it starts telling its own story."]].map(([t, d], i) => (
              <li key={t} className="border-t border-foreground/20 pt-6">
                <span className="font-display text-5xl text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="visit" className="mx-auto grid min-h-screen max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:px-10">
        <div>
          <h2 className="font-display text-5xl leading-[1] md:text-7xl">Art deserves your full attention.</h2>
          <p className="mt-8 max-w-md text-muted-foreground leading-relaxed">
            A digital exhibition space for modern and contemporary work — designed around quiet viewing,
            architectural movement and the singular presence of a painting.
          </p>
        </div>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); (e.currentTarget.querySelector("button") as HTMLButtonElement).textContent = "Thank you ✓"; }}>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Name</span>
            <input required className="mt-2 w-full border-b border-foreground/30 bg-transparent py-3 outline-hidden focus:border-foreground" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</span>
            <input required type="email" className="mt-2 w-full border-b border-foreground/30 bg-transparent py-3 outline-hidden focus:border-foreground" />
          </label>
          <Button variant="gallery" size="lg">Request a private viewing</Button>
        </form>
      </section>

      <footer className="border-t border-border px-6 py-8 text-xs text-muted-foreground md:px-10">© 2026 {ARTIST} — a digital gallery.</footer>
    </main>
  );
}
