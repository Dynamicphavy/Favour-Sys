const SERVICES = [
  {
    title: "Mobile Apps",
    description:
      "Custom Flutter applications built for both iOS and Android with seamless cloud integration.",
  },
  {
    title: "Web Solutions",
    description:
      "High-performance React web applications optimized for speed, conversion, and scalability.",
  },
  {
    title: "Backend & APIs",
    description:
      "Robust server-side architecture using Express.js and Supabase for secure data management.",
  },
  {
    title: "IoT & Automation",
    description:
      "Bridging hardware and software via ESP32, Python bots, and custom sensor-based systems.",
  },
];

const Services = () => {
  return (
    <section id="services" className="animate-reveal border-x border-border [animation-delay:400ms]">
      <div className="border-b border-border p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          04 / Services
        </span>
      </div>
      <div className="grid md:grid-cols-4">
        {SERVICES.map((service, index) => (
          <div
            key={service.title}
            className={`group p-8 transition-colors hover:bg-accent/5 ${
              index < SERVICES.length - 1 ? "border-b border-border md:border-r md:border-b-0" : ""
            }`}
          >
            <h4 className="mb-4 font-bold">{service.title}</h4>
            <p className="mb-6 text-xs leading-relaxed text-muted-foreground">{service.description}</p>
            <span className="font-mono text-[10px] text-accent opacity-0 transition-opacity group-hover:opacity-100">
              → AVAILABLE
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
