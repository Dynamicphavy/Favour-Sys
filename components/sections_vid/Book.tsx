import Link from "next/link";

const Book = () => {
  return (
    <section
      id="book"
      className="animate-reveal border-x border-b border-border py-24 [animation-delay:400ms] md:py-32"
    >
      <div className="px-8 text-center">
        <h2 className="mb-8 text-4xl font-extrabold tracking-tighter md:text-6xl">
          Got footage? Let&apos;s cut it.
        </h2>
        <div className="flex flex-col items-center gap-4">
          <a
            href="mailto:favourajayi308@gmail.com?subject=Video%20editing%20project"
            className="font-mono text-2xl break-all text-accent underline-offset-8 decoration-2 hover:underline md:text-4xl"
          >
            favourajayi308@gmail.com
          </a>
          <Link
            href="/"
            className="mt-8 font-mono text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            ← See software work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Book;
