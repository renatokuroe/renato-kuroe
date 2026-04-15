import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";

const PROJECTS = [
  {
    name: "UOL",
    title: "A streaming product used every day.",
    description:
      "A subscription platform with 90,000+ paying users, live streaming, VOD, and billing flows running in production.",
    impact:
      "I led the mobile architecture across iOS and Android, with a strong focus on stability, performance, and keeping the codebase maintainable.",
  },
  {
    name: "Carrefour, Pfizer, Novartis",
    title: "Enterprise apps with real constraints.",
    description:
      "These projects involved compliance, approvals, legacy systems, and delivery timelines that could not slip.",
    impact:
      "That kind of work teaches you to design around constraints early instead of fighting them late.",
  },
  {
    name: "EcoCloud",
    title: "Medical workflow apps in daily use.",
    description:
      "A healthcare platform focused on echocardiogram reporting, scheduling, and clinic workflows, with web and mobile usage.",
    impact:
      "I worked on product and engineering decisions that support reliable medical app flows, including reporting speed, offline continuity, and practical day-to-day use.",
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
                  {project.description}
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