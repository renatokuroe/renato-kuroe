import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";

const PRINCIPLES = [
  "I avoid shortcuts that create cleanup work for the next team.",
  "I try to keep dependencies intentional.",
  "I don't trade long-term stability for short-term speed unless there is a clear reason.",
  "I prefer steady delivery over unnecessary noise.",
] as const;

export function PrinciplesSection() {
  return (
    <div className="section-shell">
      <div className="section-meta">
        <MotionReveal y={10}>
          <p className="section-kicker">How I Work</p>
        </MotionReveal>
      </div>

      <div className="content-stack" style={{ ["--stack-gap" as string]: "2rem" }}>
        <MotionReveal delay={0.03}>
          <h2 className="section-placeholder max-w-[15ch]">
            I value clear decisions and steady delivery.
          </h2>
        </MotionReveal>

        <MotionStagger
          className="content-stack max-w-[44rem]"
          style={{ ["--stack-gap" as string]: "1.25rem" }}
          delayChildren={0.06}
        >
          {PRINCIPLES.map((principle, index) => (
            <MotionStaggerItem key={principle}>
              <div className="manifesto-item">
                <p className="manifesto-index">0{index + 1}</p>
                <p className="manifesto-text">{principle}</p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </div>
  );
}