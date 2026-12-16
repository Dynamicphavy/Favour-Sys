import Image from "next/image";

interface Edit {
  name: string;
  tag: string;
  image: string;
  alt: string;
  beforeAfter: boolean;
  blurb: string;
  specs: string;
  url: string;
  embed?: string;
}

const EDITS: Edit[] = [
  {
    name: "Social Media Reel",
    tag: "REEL",
    image: "/images/edit-reel.jpg",
    alt: "Vertical social media reel being edited on a phone with cinematic lighting",
    beforeAfter: true,
    blurb:
      "Raw phone footage cut to a punchy 20-second hook-driven reel — beat-synced cuts, animated captions, and a warm color grade.",
    specs: "9:16 · 20s · Captions · Sound design",
    url: "https://www.instagram.com/p/DSSlt1NksUm/",
    embed: "https://www.instagram.com/p/DSSlt1NksUm/embed",
  },
  {
    name: "Product Advertisement",
    tag: "AD",
    image: "/images/edit-product.jpg",
    alt: "Product advertisement still with dramatic studio rim lighting",
    beforeAfter: false,
    blurb:
      "A 30-second promo built around the product: clean motion graphics, price/offer overlays, and a clear call to action at the end.",
    specs: "1:1 & 16:9 · 30s · Motion graphics",
    url: "https://www.instagram.com/p/DSX0FwZElQA/",
    embed: "https://www.instagram.com/p/DSX0FwZElQA/embed",
  },
  {
    name: "YouTube Short",
    tag: "SHORT",
    image: "/images/edit-short.jpg",
    alt: "Creator talking to camera in a warm lit room, styled as a YouTube short",
    beforeAfter: false,
    blurb:
      "Talking-head footage tightened with jump cuts and silence removal, plus zoom emphasis and burned-in subtitles for silent viewing.",
    specs: "9:16 · 45s · Subtitles · Jump cuts",
    url: "https://www.instagram.com/p/DSdAzVNEmUD/",
    embed: "https://www.instagram.com/p/DSdAzVNEmUD/embed",
  },
  {
    name: "Cinematic Edit",
    tag: "CINEMATIC",
    image: "/images/edit-cinematic.jpg",
    alt: "Moody city street at dusk with anamorphic lens flare and teal-orange grading",
    beforeAfter: true,
    blurb:
      "Story-led b-roll sequence with paced transitions, a custom teal-and-orange grade, and layered ambient sound.",
    specs: "16:9 · 60s · Color grading",
    url: "https://www.instagram.com/reel/DOO6WgMjNzM/",
    embed: "https://www.instagram.com/reel/DOO6WgMjNzM/embed",
  },
];

const Featured = () => {
  return (
    <section id="featured" className="animate-reveal border-x border-border [animation-delay:200ms]">
      <div className="flex items-center justify-between border-b border-border p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          02 / Featured Edits
        </span>
        <span className="font-mono text-[10px] text-accent">{EDITS.length} REELS ON DECK</span>
      </div>

      <div className="grid md:grid-cols-2">
        {EDITS.map((edit, index) => (
          <article
            key={edit.name}
            className={`group border-b border-border p-8 transition-colors duration-500 hover:bg-card md:p-12 ${
              index % 2 === 0 ? "md:border-r" : ""
            }`}
          >
            {edit.embed ? (
              <iframe
                src={edit.embed}
                title={edit.name}
                loading="lazy"
                allowFullScreen
                className="h-[600px] w-full rounded-sm border-0 bg-card"
              />
            ) : (
              <a
                href={edit.url}
                target="_blank"
                rel="noreferrer"
                className="relative block"
                aria-label={`Watch ${edit.name}`}
              >
                <Image
                  src={edit.image}
                  alt={edit.alt}
                  width={1024}
                  height={768}
                  className="aspect-[4/3] w-full rounded-sm object-cover outline-1 -outline-offset-1 outline-foreground/5"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex size-16 items-center justify-center rounded-full bg-accent text-background">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 translate-x-[2px]" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
                {edit.beforeAfter && (
                  <span className="absolute left-3 top-3 bg-background/90 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-accent">
                    Before → After
                  </span>
                )}
              </a>
            )}

            <div className="mt-6 mb-3 flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">{edit.name}</h2>
              <span className="bg-foreground px-2 py-1 font-mono text-[10px] text-background">{edit.tag}</span>
            </div>
            <p className="text-sm text-muted-foreground">{edit.blurb}</p>
            <p className="mt-4 font-mono text-[11px] text-muted-foreground">{edit.specs}</p>
            <a
              href={edit.url}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block border-b-2 border-accent pb-1 font-mono text-xs font-bold transition-colors group-hover:text-accent"
            >
              WATCH VIDEO
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Featured;
