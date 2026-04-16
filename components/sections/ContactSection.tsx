import Link from "next/link";

import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import { SITE_CONFIG } from "@/lib/constants";

export function ContactSection() {
  return (
    <div className="section-shell">
      <div className="section-meta">
        <MotionReveal y={10}>
          <p className="section-kicker">Contact</p>
        </MotionReveal>
      </div>

      <div className="content-stack" style={{ ["--stack-gap" as string]: "1.5rem" }}>
        <MotionReveal delay={0.03}>
          <h2 className="section-placeholder max-w-[16ch]">
            I’m open to product, platform, and technical leadership work.
          </h2>
        </MotionReveal>

        <MotionStagger
          className="content-stack"
          style={{ ["--stack-gap" as string]: "1.5rem" }}
          delayChildren={0.05}
        >
          <MotionStaggerItem>
            <p className="section-note max-w-[42rem]">
              The best fit is usually a team that cares about product quality,
              technical clarity, and long-term ownership.
            </p>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <p className="section-note max-w-[42rem] text-white/62">
              If that sounds like what you need, feel free to reach out.
            </p>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-white/72">
              <Link
                className="transition-colors duration-300 hover:text-white"
                href="mailto:hello@renatokuroe.com"
              >
                hello@renatokuroe.com
              </Link>
              <Link
                className="transition-colors duration-300 hover:text-white"
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </Link>
              {/* <Link
                className="transition-colors duration-300 hover:text-white"
                href={SITE_CONFIG.social.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </Link> */}
            </div>
          </MotionStaggerItem>
        </MotionStagger>
      </div>
    </div>
  );
}