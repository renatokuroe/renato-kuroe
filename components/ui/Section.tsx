import { cn } from "@/lib/utils";
import { Container } from "./Container";

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    className?: string;
    contained?: boolean;
    divider?: boolean;
}

export function Section({
    children,
    id,
    className,
    contained = true,
    divider = true,
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(
                "relative py-20 sm:py-28 lg:py-36",
                divider && "section-divider",
                className,
            )}
        >
            {contained ? <Container className="relative">{children}</Container> : children}
        </section>
    );
}
