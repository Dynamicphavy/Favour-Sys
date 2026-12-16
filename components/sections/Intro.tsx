const Intro = () => {
  return (
    <section className="animate-reveal border-x border-border py-24 md:py-32">
      <div className="px-8 md:px-16">
        <p className="mb-6 font-mono text-sm text-accent">[BUILDER_EST_2024]</p>
        <h1 className="mb-8 text-5xl leading-[0.9] font-extrabold tracking-tight text-balance md:text-8xl">
          Hi, I&apos;m Favour. <br />I build functional software systems.
        </h1>
        <p className="mb-10 max-w-2xl text-xl leading-relaxed text-muted-foreground text-pretty">
          Computer Engineering student specializing in high-performance web applications, Flutter
          mobile experiences, and IoT-integrated dashboards.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="bg-foreground px-8 py-4 font-mono text-sm uppercase tracking-wider text-background transition-colors hover:bg-accent"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            className="border border-border px-8 py-4 font-mono text-sm uppercase tracking-wider transition-colors hover:border-foreground"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Intro;
