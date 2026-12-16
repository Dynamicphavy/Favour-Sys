import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tighter">
          <span className="size-2 bg-accent" /> FAVOUR.SYS
        </a>
        <div className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-widest">
          <div className="hidden gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
                {link.label}
              </a>
            ))}
          </div>
          <Link
            href="/vid"
            className="border border-accent px-3 py-1.5 text-accent transition-colors hover:bg-accent hover:text-background"
          >
            Video Editing
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
