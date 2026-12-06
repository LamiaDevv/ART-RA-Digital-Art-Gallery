import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { works, ARTIST } from "@/lib/works";

export const Route = createFileRoute("/works/$slug")({
  loader: ({ params }) => {
    const i = works.findIndex((w) => w.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const w = loaderData ? works[loaderData.i] : undefined;
    return {
      meta: w
        ? [
            { title: `${w.title} — ${ARTIST}` },
            { name: "description", content: w.note },
            { property: "og:title", content: `${w.title} — ${ARTIST}` },
            { property: "og:description", content: w.note },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ]
        : [{ title: `Artwork — ${ARTIST}` }, { name: "robots", content: "noindex" }],
    };
  },
  component: Story,
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-display text-4xl">This painting isn't on the wall.</h1>
      <Link to="/" className="text-sm uppercase tracking-[0.2em] underline">Back to the gallery</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6 font-display text-3xl">Something went wrong.</div>
  ),
});

function Story() {
  const { i } = Route.useLoaderData();
  const w = works[i];
  const next = works[(i + 1) % works.length];
  if (!w || !next) throw notFound();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between gap-4 px-5 py-4 md:px-10 md:py-5">
        <Link to="/" className="font-display text-base tracking-wide md:text-xl">{ARTIST}</Link>
        <Link to="/" hash="works" className="text-[10px] uppercase tracking-[0.2em] md:text-xs">← All works</Link>
      </header>

      <section className="bg-ink px-6 py-12 md:py-20">
        <img src={w.src} alt={w.title} className="mx-auto max-h-[75vh] w-auto max-w-full border-[12px] border-frame shadow-2xl" />
      </section>

      <article className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Work {String(i + 1).padStart(2, "0")} · {w.year}</p>
        <h1 className="mt-4 font-display text-5xl leading-none md:text-7xl">{w.title}</h1>
        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-foreground/15 py-5 text-sm">
          <div><dt className="text-muted-foreground">Medium</dt><dd className="mt-1">{w.medium}</dd></div>
          <div><dt className="text-muted-foreground">Size</dt><dd className="mt-1">{w.size}</dd></div>
          <div><dt className="text-muted-foreground">Year</dt><dd className="mt-1">{w.year}</dd></div>
        </dl>
        <blockquote className="my-12 font-display text-3xl italic leading-snug md:text-4xl">“{w.quote}”</blockquote>
        <h2 className="text-xs uppercase tracking-[0.3em] text-muted-foreground">The story</h2>
        <div className="mt-6 space-y-6 text-lg leading-relaxed">
          {w.story.map((p) => <p key={p}>{p}</p>)}
        </div>
      </article>

      <Link to="/works/$slug" params={{ slug: next.slug }} className="group block bg-secondary px-6 py-16 text-center md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Next painting</p>
        <p className="mt-4 font-display text-4xl md:text-6xl">{next.title} →</p>
        <img src={next.src} alt="" loading="lazy" className="mx-auto mt-10 w-48 border-8 border-frame shadow-xl transition-transform duration-500 group-hover:scale-105 md:w-64" />
      </Link>
    </main>
  );
}
