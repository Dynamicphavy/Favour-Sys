import Image from "next/image";

interface ProjectItem {
  name: string;
  tag: string;
  image: string;
  alt: string;
  problem: string;
  solution: string;
  tech: string;
  liveUrl?: string;
  github?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    name: "The Place Soteria",
    tag: "NEXT.JS / SUPABASE",
    image: "/images/place-soteria-site.png",
    alt: "The Place Soteria radiodiagnostics center website explaining scan preparation and WhatsApp referrals",
    problem:
      "Diagnostic scans can be intimidating, leaving patients confused by medical jargon, unsure how to prepare, and frustrated by slow, unclear booking processes.",
    solution:
      "I built a clear, patient-first website for The Place Soteria Radiodiagnostics Center that explains scan procedures in plain English and integrates instant WhatsApp referral uploads for frictionless booking.",
    tech: "Next.js · Supabase",
    liveUrl: "https://soteria-web.favourajayi308.workers.dev/",
    github: "https://github.com/Dynamicphavy/soteria-web",
  },
  {
    name: "Wearable Health Sys",
    tag: "IOT / WEB",
    image: "/images/project-health.jpg",
    alt: "ESP32 circuit board with sensors connected to a web health-monitoring dashboard",
    problem:
      "Remote patient monitoring often lacks real-time data flow between hardware and clinical dashboards.",
    solution:
      "ESP32-based wearable transmitting vitals to Firebase. Features an admin dashboard with automated email alerts for abnormal readings.",
    tech: "ESP32 · Firebase · JavaScript · IoT Sensors",
    liveUrl: "https://wearable-health-monitoring.onrender.com/log.html",
    github: "https://github.com/Dynamicphavy/Health-Monitoring",
  },
  {
    name: "ClinicStock",
    tag: "NEXT.JS / SUPABASE",
    image: "/images/clinicstock-dashboard.png",
    alt: "ClinicStock inventory dashboard tracking clinic supplies, stock levels, batches, and expiry dates",
    problem:
      "Small clinics need to know what supplies they have, how much remains, which batches are approaching expiry, what needs replenishing and who changed stock records. Spreadsheets and paper records can make this difficult to manage consistently.",
    solution:
      "ClinicStock provides a central inventory dashboard for registering products, tracking stock movements, monitoring batch expiry dates and generating reports.",
    tech: "Next.js · Supabase",
    liveUrl: "https://clinicstock.favourajayi308.workers.dev/",
    github: "https://github.com/Dynamicphavy/clinicstock",
  },
];

const Project = () => {
  return (
    <section id="projects" className="animate-reveal border-x border-border [animation-delay:300ms]">
      <div className="flex items-center justify-between border-b border-border p-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          03 / Case Studies
        </span>
        <span className="font-mono text-[10px] text-accent">{PROJECTS.length} ACTIVE MODULES</span>
      </div>

      {PROJECTS.map((project, index) => (
        <article
          key={project.name}
          className="group grid border-b border-border transition-colors duration-500 hover:bg-card md:grid-cols-2"
        >
          <div
            className={`border-b border-border p-8 md:border-b-0 md:p-12 ${
              index % 2 === 1 ? "md:order-last md:border-l" : "md:border-r"
            }`}
          >
            <Image
              src={project.image}
              alt={project.alt}
              width={1200}
              height={900}
              className="aspect-[4/3] w-full rounded-sm object-cover outline-1 -outline-offset-1 outline-foreground/5"
            />
          </div>
          <div className="flex flex-col justify-between p-8 md:p-12">
            <div>
              <div className="mb-4 flex items-center justify-between gap-4">
                <h3 className="text-3xl font-bold tracking-tight">{project.name}</h3>
                <span className="shrink-0 bg-foreground px-2 py-1 font-mono text-[10px] text-background">
                  {project.tag}
                </span>
              </div>
              <div className="space-y-6">
                <div>
                  <span className="mb-1 block font-mono text-[10px] uppercase text-accent">
                    The Problem
                  </span>
                  <p className="text-sm text-muted-foreground">{project.problem}</p>
                </div>
                <div>
                  <span className="mb-1 block font-mono text-[10px] uppercase text-accent">
                    The Solution
                  </span>
                  <p className="text-sm text-muted-foreground">{project.solution}</p>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground">{project.tech}</p>
              </div>
            </div>
            {(project.liveUrl || project.github) && (
              <div className="mt-10 flex gap-4">
                <a
                  href={project.liveUrl ?? project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="border-b-2 border-accent pb-1 font-mono text-xs font-bold transition-colors group-hover:text-accent"
                >
                  VIEW PROJECT
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="border-b-2 border-border pb-1 font-mono text-xs font-bold transition-colors hover:border-foreground"
                  >
                    SOURCE CODE
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      ))}
    </section>
  );
};

export default Project;
