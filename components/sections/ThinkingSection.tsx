import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";

export function ThinkingSection() {
  return (
    <div className="section-shell">
      <div className="section-meta">
        <MotionReveal y={10}>
          <p className="section-kicker">How I Think</p>
        </MotionReveal>
      </div>

      <div className="content-stack" style={{ ["--stack-gap" as string]: "1.5rem" }}>
        <MotionReveal delay={0.03}>
          <h2 className="section-placeholder max-w-[15ch]">
            Good engineering should make the product easier to run.
          </h2>
        </MotionReveal>

        <MotionStagger
          className="content-stack"
          style={{ ["--stack-gap" as string]: "1.5rem" }}
          delayChildren={0.05}
        >
          <MotionStaggerItem>
            <p className="section-note max-w-[42rem] text-white/62">
              I try to keep the work practical.
            </p>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <p className="section-note max-w-[42rem]">
              Systems need to hold up under load. They also need to stay clear
              enough for the next team to work on.
            </p>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <p className="section-note max-w-[42rem]">
              That usually means thinking about product goals, architecture, and
              delivery at the same time.
            </p>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <p className="section-note max-w-[42rem] text-white/68">
              It&apos;s not glamorous, but it avoids a lot of rework later.
            </p>
          </MotionStaggerItem>
        </MotionStagger>
      </div>
    </div>
  );
}