"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MotionStaggerProps {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    stagger?: number;
    delayChildren?: number;
}

interface MotionStaggerItemProps {
    children: ReactNode;
    className?: string;
    y?: number;
    duration?: number;
}

export function MotionStagger({
    children,
    className,
    style,
    stagger = 0.1,
    delayChildren = 0,
}: MotionStaggerProps) {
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
            variants={{
                hidden: { opacity: 1 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: stagger, delayChildren },
                },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
        >
            {children}
        </motion.div>
    );
}

export function MotionStaggerItem({
    children,
    className,
    y = 28,
    duration = 0.78,
}: MotionStaggerItemProps) {
    const prefersReducedMotion = useReducedMotion();

    if (prefersReducedMotion) {
        return <div className={className}>{children}</div>;
    }

    return (
        <motion.div
            className={className}
            variants={{
                hidden: { opacity: 0, y, scale: 0.985 },
                visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration, ease: [0.16, 1, 0.3, 1] },
                },
            }}
        >
            {children}
        </motion.div>
    );
}