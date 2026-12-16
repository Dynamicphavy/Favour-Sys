import Link from "next/link";

const Nav = () => {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tighter">
          <span className="size-2 bg-accent" /> FAVOUR.SYS
        </Link>
        <div className="flex gap-8 font-mono text-[11px] uppercase tracking-widest">
          <Link href="/" className="transition-colors hover:text-accent">
            Software
          </Link>
          <Link href="/vid" className="text-accent">
            Video Editing
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
