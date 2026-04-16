"use client";

import { useRef } from "react";
import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";

import { Container } from "@/components/ui/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { MotionStagger, MotionStaggerItem } from "@/components/motion/MotionStagger";

export function HeroSection() {
    const sectionRef = useRef<HTMLElement | null>(null);
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const gridY = useSpring(useTransform(scrollYProgress, [0, 1], [-20, 20]), {
        stiffness: 90,
        damping: 26,
        mass: 0.35,
    });
    const primaryGlowY = useSpring(
        useTransform(scrollYProgress, [0, 1], [-16, 24]),
        {
            stiffness: 90,
            damping: 28,
            mass: 0.35,
        },
    );
    const secondaryGlowY = useSpring(
        useTransform(scrollYProgress, [0, 1], [-10, 16]),
        {
            stiffness: 90,
            damping: 28,
            mass: 0.35,
        },
    );

    return (
        <section
            ref={sectionRef}
            className="relative isolate overflow-hidden pt-20 pb-14 md:pt-24 md:pb-20 lg:pt-24 lg:pb-24"
        >
            <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                <motion.div
                    className="hero-grid absolute inset-0"
                    style={prefersReducedMotion ? undefined : { y: gridY }}
                />
                <motion.div
                    className="hero-glow hero-glow-primary absolute left-1/2 top-[-14rem] h-[34rem] w-[34rem] -translate-x-1/2"
                    style={prefersReducedMotion ? undefined : { y: primaryGlowY }}
                />
                <motion.div
                    className="hero-glow hero-glow-secondary absolute right-[-10rem] top-1/3 h-[24rem] w-[24rem]"
                    style={prefersReducedMotion ? undefined : { y: secondaryGlowY }}
                />
                <div className="hero-fade absolute inset-x-0 bottom-0 h-40" />
            </div>

            <Container className="relative">
                <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10 xl:gap-14">
                    <div className="max-w-[50rem] pt-4 sm:pt-6 lg:pt-8">
                        <MotionReveal className="mb-8 flex items-center gap-4 sm:mb-12" y={24}>
                            <span className="h-px w-10 bg-white/14" />
                            <p className="section-kicker text-white/42">
                                Senior Mobile Engineer · Tech Lead
                            </p>
                        </MotionReveal>

                        <MotionReveal delay={0.04} y={34}>
                            <h1 className="max-w-[10ch] text-4xl font-medium tracking-[-0.07em] text-white [text-wrap:balance] sm:text-6xl sm:leading-[0.98] md:text-[4.5rem] md:leading-[0.94] lg:text-[5.5rem] lg:leading-[0.93] xl:text-[6.25rem]">
                                I build mobile systems used in real products, with real users and real constraints.
                            </h1>
                        </MotionReveal>

                        <MotionStagger
                            className="content-stack mt-10 max-w-[28rem]"
                            style={{ ["--stack-gap" as string]: "1rem" }}
                            delayChildren={0.08}
                        >
                            <MotionStaggerItem>
                                <p className="text-pretty text-base leading-7 text-white/58 sm:text-[1.0625rem] sm:leading-8">
                                    Streaming platforms, enterprise apps, and systems in production.
                                </p>
                            </MotionStaggerItem>
                            <MotionStaggerItem>
                                <p className="text-pretty text-base leading-7 text-white/72 sm:text-[1.0625rem] sm:leading-8">
                                    I focus on reliability, performance, and architecture that teams
                                    can evolve over time.
                                </p>
                            </MotionStaggerItem>
                            <MotionStaggerItem>
                                <div className="hidden h-px w-24 bg-white/12 sm:block" />
                            </MotionStaggerItem>
                        </MotionStagger>
                    </div>

                    <div className="flex items-end lg:justify-end">
                        <MotionReveal
                            className="hero-indicator w-full max-w-[15rem] transition-transform duration-500 motion-safe:hover:-translate-y-0.5"
                            delay={0.1}
                            y={24}
                        >
                            <p className="hero-indicator-value">1M+</p>
                            <p className="hero-indicator-label">downloads, sign-ups, interactions</p>
                            <p className="hero-indicator-context">
                                across published apps
                            </p>
                        </MotionReveal>
                    </div>
                </div>
            </Container>
        </section>
    );
}