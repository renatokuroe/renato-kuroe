import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";

const PROJECTS = [
  {
    name: "UOL",
    title: "Streaming platform with daily active usage.",
    context:
      "Subscription product with 90,000+ paying users, live streams, VOD, and billing flows in production.",
    responsibility:
      "Led mobile architecture across iOS and Android, including app structure, release quality, and performance direction.",
    impact:
      "Improved reliability in critical journeys and helped the team ship features consistently without increasing technical risk.",
  },
  {
    name: "Carrefour, Pfizer, Novartis",
    title: "Enterprise mobile and platform initiatives.",
    context:
      "Projects shaped by compliance, approvals, legacy integrations, and delivery timelines with limited margin for delay.",
    responsibility:
      "Defined architecture and delivery approach with cross-functional teams, balancing technical quality with business deadlines.",
    impact:
      "Delivered production systems that met operational constraints while keeping the codebase maintainable for long-term ownership.",
  },
  {
    name: "EcoCloud",
    title: "Healthcare workflow systems in daily operation.",
    context:
      "Medical platform for echocardiogram reporting, scheduling, and clinic operations across web and mobile apps.",
    responsibility:
      "Worked on product and engineering decisions around workflow reliability, offline behavior, and performance in routine clinical use.",
    impact:
      "Supported faster reporting and more stable day-to-day usage for teams that depend on the system continuously.",
  },
] as const;

export function WorkSection() {
  return (
    <div className="section-shell">
      <div className="section-meta">
        <MotionReveal y={10}>
          <p className="section-kicker">Selected Work</p>
        </MotionReveal>
      </div>

      <MotionStagger
        className="content-stack"
        style={{ ["--stack-gap" as string]: "2.25rem" }}
        delayChildren={0.05}
      >
        {PROJECTS.map((project) => (
          <MotionStaggerItem key={project.name}>
            <article className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
              <div className="content-stack" style={{ ["--stack-gap" as string]: "0.75rem" }}>
                <p className="section-kicker text-white/36">{project.name}</p>
                <h2 className="section-placeholder max-w-[16ch] text-[clamp(2rem,3.5vw,3.5rem)]">
                  {project.title}
                </h2>
                <p className="section-note max-w-[40rem] text-white/62">
                  {project.context}
                </p>
                <p className="section-note max-w-[44rem] text-white/58">
                  {project.responsibility}
                </p>
                <p className="section-note max-w-[44rem] text-white/52">
                  {project.impact}
                </p>
              </div>
            </article>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </div>
  );
}