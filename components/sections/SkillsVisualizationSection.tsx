"use client";

import { useRef, useState } from "react";
import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";
import { cn } from "@/lib/utils";

const SKILL_CLUSTERS = [
    {
        name: "Mobile",
        description: "Production mobile engineering",
        skills: [
            "Flutter",
            "iOS Swift/Obj-C",
            "Android Java/Kotlin",
            "App architecture",
            "Performance tuning",
            "Store delivery pipeline",
        ],
        floatDuration: 10,
    },
    {
        name: "Architecture",
        description: "Systems that scale and stay maintainable",
        skills: [
            "Scalable architecture",
            "API & backend integration",
            "Performance optimization",
            "Technical leadership",
            "Cross-platform strategy",
        ],
        floatDuration: 12,
    },
    {
        name: "AI / Automation",
        description: "AI in real products",
        skills: [
            "LLM integrations",
            "Automation (n8n)",
            "API orchestration",
            "Data-driven features",
            "Latency and reliability considerations",
        ],
        floatDuration: 11,
    },
] as const;

export function SkillsVisualizationSection() {
    const boardRef = useRef<HTMLDivElement | null>(null);
    const prefersReducedMotion = useReducedMotion();
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const { scrollYProgress } = useScroll({
        target: boardRef,
        offset: ["start end", "end start"],
    });

    const parallaxOne = useSpring(useTransform(scrollYProgress, [0, 1], [-14, 14]), {
        stiffness: 90,
        damping: 28,
        mass: 0.35,
    });
    const parallaxTwo = useSpring(
        useTransform(scrollYProgress, [0, 1], [-10, 12]),
        {
            stiffness: 90,
            damping: 28,
            mass: 0.35,
        },
    );
    const parallaxThree = useSpring(
        useTransform(scrollYProgress, [0, 1], [-16, 14]),
        {
            stiffness: 90,
            damping: 28,
            mass: 0.35,
        },
    );

    const parallaxMap = [parallaxOne, parallaxTwo, parallaxThree];

    return (
        <div className="section-shell">
            <div className="section-meta">
                <MotionReveal y={10}>
                    <p className="section-kicker">Skills Visualization</p>
                </MotionReveal>
            </div>

            <div className="content-stack" style={{ ["--stack-gap" as string]: "2rem" }}>
                <MotionReveal delay={0.03}>
                    <h2 className="section-placeholder max-w-[15ch]">
                        Capabilities I use to build and deliver production systems.
                    </h2>
                </MotionReveal>

                <MotionReveal delay={0.06}>
                    <p className="section-note max-w-[40rem]">
                        Grouped by how I actually work in real projects.
                    </p>
                </MotionReveal>

                <div ref={boardRef} className="relative mx-auto w-full overflow-hidden rounded-3xl border border-white/12 bg-[linear-gradient(to_bottom,#070b12,#05070d)] p-6 shadow-[0_24px_65px_rgba(0,0,0,0.5)] sm:p-8 lg:p-10">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(0,112,243,0.06),transparent_34%),radial-gradient(circle_at_82%_74%,rgba(255,255,255,0.02),transparent_30%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.016)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.016)_1px,transparent_1px)] bg-[size:56px_56px] opacity-20" />

                    <MotionStagger
                        className="relative grid items-stretch gap-4 lg:grid-cols-3"
                        stagger={0.09}
                        delayChildren={0.06}
                    >
                        {SKILL_CLUSTERS.map((cluster, index) => (
                            <MotionStaggerItem key={cluster.name}>
                                <motion.div
                                    style={
                                        prefersReducedMotion ? undefined : { y: parallaxMap[index] }
                                    }
                                    animate={
                                        prefersReducedMotion
                                            ? undefined
                                            : {
                                                scale: hoveredIndex === index ? 1.04 : 1,
                                                opacity:
                                                    hoveredIndex === null || hoveredIndex === index
                                                        ? 1
                                                        : 0.66,
                                            }
                                    }
                                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <motion.article
                                        className={cn(
                                            "relative h-full rounded-2xl border bg-white/[0.06] p-5 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-500",
                                            hoveredIndex === index
                                                ? "border-white/30 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_22px_44px_rgba(0,112,243,0.10)]"
                                                : "border-white/20",
                                        )}
                                        animate={
                                            prefersReducedMotion
                                                ? undefined
                                                : { y: [0, -7, 0, 6, 0] }
                                        }
                                        transition={
                                            prefersReducedMotion
                                                ? undefined
                                                : {
                                                    duration: cluster.floatDuration,
                                                    repeat: Number.POSITIVE_INFINITY,
                                                    ease: "easeInOut",
                                                }
                                        }
                                        onHoverStart={() => setHoveredIndex(index)}
                                        onHoverEnd={() => setHoveredIndex(null)}
                                    >
                                        <div
                                            className={cn(
                                                "pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_-20%,rgba(0,112,243,0.12),transparent_56%)] opacity-0 transition-opacity duration-500",
                                                hoveredIndex === index && "opacity-100",
                                            )}
                                        />

                                        <p className="section-kicker text-white/42">{cluster.name}</p>
                                        <p className="mt-3 text-sm text-white/68">{cluster.description}</p>

                                        <div className="mt-5 flex flex-wrap gap-2.5">
                                            {cluster.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="rounded-full border border-white/18 bg-white/[0.045] px-3 py-1.5 text-[0.72rem] tracking-[0.04em] text-white/82"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.article>
                                </motion.div>
                            </MotionStaggerItem>
                        ))}
                    </MotionStagger>
                </div>
            </div>
        </div>
    );
}