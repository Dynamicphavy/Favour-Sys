const CAPABILITIES = [
  "Short-form videos",
  "Instagram / Facebook Reels",
  "YouTube videos",
  "Promotional videos",
  "Social media content",
  "Motion graphics",
  "Captions / subtitles",
  "Color correction",
];

const Capability = () => {
  return (
    <section className="animate-reveal grid border-x border-b border-border [animation-delay:100ms] md:grid-cols-[1fr_2fr]">
      <div className="border-b border-border p-8 md:border-r md:border-b-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          01 / Capabilities
        </span>
      </div>
      <div className="grid grid-cols-2 gap-x-8 gap-y-4 p-8 md:p-16">
        {CAPABILITIES.map((item) => (
          <div key={item} className="flex items-center gap-2 text-sm font-medium">
            <span className="size-1.5 rounded-full bg-accent" />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Capability;
