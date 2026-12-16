const SKILL_GROUPS = [
  {
    title: "Web",
    items: ["React", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS", "Express.js"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "Firebase Auth", "Push Notifications"],
  },
  {
    title: "Backend",
    items: ["Python", "Supabase / SQL", "IoT (ESP32 / Arduino)", "Git / GitHub"],
  },
];

const About = () => {
  return (
    <>
      {/* About */}
      <section
        id="about"
        className="animate-reveal grid border-x border-b border-border [animation-delay:100ms] md:grid-cols-[1fr_2fr]"
      >
        <div className="border-b border-border p-8 md:border-r md:border-b-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            01 / Identity
          </span>
        </div>
        <div className="p-8 md:p-16">
          <p className="text-2xl leading-snug text-balance">
            I bridge the gap between hardware and software. From Python bots that automate
            workflows to ESP32-powered health systems, I build tools that solve tangible problems
            for businesses and users.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="animate-reveal grid border-x border-b border-border [animation-delay:200ms] md:grid-cols-[1fr_2fr]"
      >
        <div className="border-b border-border p-8 md:border-r md:border-b-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            02 / Toolkit
          </span>
        </div>
        <div className="grid grid-cols-1 gap-12 p-8 sm:grid-cols-3 md:p-16">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 flex items-center gap-2 font-mono text-xs font-bold uppercase">
                <span className="size-1.5 rounded-full bg-accent" /> {group.title}
              </h3>
              <ul className="space-y-2 text-sm font-medium text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;
