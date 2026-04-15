"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MotionRevealProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    delay?: number;
    y?: number;
    duration?: number;
}

export function MotionReveal({
    children,
    className,
    style,
    delay = 0,
    y = 30,
    duration = 0.8,
}: MotionRevealProps) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return (
            <div className={className} style={style}>
                {children}
            </div>
        );
    }

    return (
        <motion.div
            className={className}
            style={style}
            initial={{ opacity: 0, y, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25, margin: "0px 0px -10% 0px" }}
            transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </motion.div>
    );
}