const Int = () => {
  return (
    <section className="animate-reveal border-x border-border py-24 md:py-32">
      <div className="px-8 md:px-16">
        <p className="mb-6 font-mono text-sm text-accent">[EDIT_BAY]</p>
        <h1 className="mb-8 text-5xl leading-[0.9] font-extrabold tracking-tight text-balance md:text-8xl">
          Edits that hold <br />
          attention.
        </h1>
        <p className="mb-10 max-w-2xl text-xl leading-relaxed text-muted-foreground text-pretty">
          Reels, ads, shorts, and cinematic cuts — edited for the first three seconds and built to
          keep people watching until the last frame.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#featured"
            className="bg-foreground px-8 py-4 font-mono text-sm uppercase tracking-wider text-background transition-colors hover:bg-accent"
          >
            Watch Featured Edits
          </a>
          <a
            href="#book"
            className="border border-border px-8 py-4 font-mono text-sm uppercase tracking-wider transition-colors hover:border-foreground"
          >
            Book an Edit
          </a>
        </div>
      </div>
    </section>
  );
};

export default Int;
