const Contact = () => {
  return (
    <section
      id="contact"
      className="animate-reveal border-x border-b border-border py-24 [animation-delay:500ms] md:py-32"
    >
      <div className="px-8 text-center">
        <h2 className="mb-8 text-4xl font-extrabold tracking-tighter md:text-6xl">
          Ready to build your idea?
        </h2>
        <div className="flex flex-col items-center gap-4">
          <a
            href="mailto:favourajayi308@gmail.com"
            className="font-mono text-2xl break-all text-accent underline-offset-8 decoration-2 hover:underline md:text-4xl"
          >
            favourajayi308@gmail.com
          </a>
          <div className="mt-8 flex gap-6">
            <a
              href="https://github.com/Dynamicphavy"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ajayi-favour-34baa9423/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
