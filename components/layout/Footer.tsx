import { Container } from "@/components/ui/Container";
import { SITE_CONFIG } from "@/lib/constants";

export function Footer() {
    return (
        <footer className="border-t border-white/8 py-8">
            <Container>
                <p className="text-sm text-[#888]">
                    © {new Date().getFullYear()} {SITE_CONFIG.name}
                </p>
            </Container>
        </footer>
    );
}
