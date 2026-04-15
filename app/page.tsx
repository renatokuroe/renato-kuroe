import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { SkillsVisualizationSection } from "@/components/sections/SkillsVisualizationSection";
import { ThinkingSection } from "@/components/sections/ThinkingSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { Section } from "@/components/ui/Section";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    jobTitle: "Senior Mobile & Fullstack Engineer",
    alumniOf: "Master's Degree in Computer Science",
    sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.github],
    knowsAbout: SITE_CONFIG.keywords,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <HeroSection />

      <Section id="thinking">
        <ThinkingSection />
      </Section>

      <Section id="skills">
        <SkillsVisualizationSection />
      </Section>

      <Section id="work">
        <WorkSection />
      </Section>

      <Section id="principles">
        <PrinciplesSection />
      </Section>

      <Section id="contact">
        <ContactSection />
      </Section>
    </>
  );
}
