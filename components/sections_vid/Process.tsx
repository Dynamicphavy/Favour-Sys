const PROCESS = [
  {
    title: "Brief",
    description: "You share footage, references, and the goal — views, sales, or brand awareness.",
  },
  {
    title: "First Cut",
    description: "Structure, pacing, and hook come first. You review a draft within 48 hours.",
  },
  {
    title: "Polish",
    description: "Motion graphics, captions, sound design, and color grading applied on approval.",
  },
  {
    title: "Delivery",
    description: "Exported for each platform — vertical, square, and widescreen versions.",
  },
];

const Process = () => {
  return (
    <section className="animate-reveal border-x border-border [animation-delay:300ms]">
      <div className="border-b border-border p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          03 / Process
        </span>
      </div>
      <div className="grid md:grid-cols-4">
        {PROCESS.map((step, index) => (
          <div
            key={step.title}
            className={`group p-8 transition-colors hover:bg-accent/5 ${
              index < PROCESS.length - 1 ? "border-b border-border md:border-r md:border-b-0" : ""
            }`}
          >
            <span className="mb-4 block font-mono text-[10px] text-accent">0{index + 1}</span>
            <h3 className="mb-4 font-bold">{step.title}</h3>
            <p className="text-xs leading-relaxed text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
