"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Container } from "@/components/ui/Container";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                scrolled
                    ? "border-b border-white/8 bg-[#0a0a0a]/80 backdrop-blur-md"
                    : "bg-transparent",
            )}
        >
            <Container>
                <nav className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-sm font-semibold tracking-tight text-[#ededed] transition-opacity hover:opacity-70"
                    >
                        {SITE_CONFIG.name}
                    </Link>

                    {/* Desktop links */}
                    <ul className="hidden items-center gap-8 md:flex">
                        {NAV_LINKS.map(({ label, href }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className="text-sm text-[#888] transition-colors hover:text-[#ededed]"
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <Link
                        href="#contact"
                        className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm text-[#ededed] transition-colors hover:border-[#0070f3] hover:text-[#0070f3] md:block"
                    >
                        Let's talk
                    </Link>

                    {/* Mobile toggle */}
                    <button
                        type="button"
                        aria-label="Toggle menu"
                        onClick={() => setMobileOpen((v) => !v)}
                        className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
                    >
                        <span
                            className={cn(
                                "block h-px w-5 bg-[#ededed] transition-transform",
                                mobileOpen && "translate-y-[3px] rotate-45",
                            )}
                        />
                        <span
                            className={cn(
                                "block h-px w-5 bg-[#ededed] transition-opacity",
                                mobileOpen && "opacity-0",
                            )}
                        />
                        <span
                            className={cn(
                                "block h-px w-5 bg-[#ededed] transition-transform",
                                mobileOpen && "-translate-y-[3px] -rotate-45",
                            )}
                        />
                    </button>
                </nav>
            </Container>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="border-t border-white/8 bg-[#0a0a0a] md:hidden">
                    <Container>
                        <ul className="flex flex-col py-4">
                            {NAV_LINKS.map(({ label, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-3 text-sm text-[#888] transition-colors hover:text-[#ededed]"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-2">
                                <Link
                                    href="#contact"
                                    onClick={() => setMobileOpen(false)}
                                    className="text-sm text-[#0070f3]"
                                >
                                    Let's talk →
                                </Link>
                            </li>
                        </ul>
                    </Container>
                </div>
            )}
        </header>
    );
}
