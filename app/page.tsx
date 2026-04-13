import type { Metadata } from "next";
import { brand, hero } from "content/voice";
import { AnnouncementBar } from "components/sections/announcement-bar";
import { SiteHeader } from "components/sections/site-header";
import { Hero } from "components/sections/hero";
import { BigIdea } from "components/sections/big-idea";
import { ThreePathways } from "components/sections/three-pathways";
import { ClinicalStrip } from "components/sections/clinical-strip";
import { CyclePhases } from "components/sections/cycle-phases";
import { SocialProof } from "components/sections/social-proof";
import { HalalPromise } from "components/sections/halal-promise";
import { EdhiFoundation } from "components/sections/edhi-foundation";
import { HeritageFootnote } from "components/sections/heritage-footnote";
import { FinalCta } from "components/sections/final-cta";
import { SiteFooter } from "components/sections/site-footer";

export const metadata: Metadata = {
  title: `${brand.name} ${brand.product} — ${brand.tagline}`,
  description: hero.body,
  openGraph: {
    type: "website",
    title: `${brand.name} ${brand.product} — ${brand.tagline}`,
    description: hero.body,
    images: ["/brand/og-cover.jpg"],
  },
};

/**
 * Homepage — composes the 10 brief sections in order:
 *   1. Hero (with press strip baked in)
 *   2. The single big idea
 *   3. Three-pathway system
 *   4. Clinical evidence strip
 *   5. Cycle-aligned positioning
 *   6. Social proof
 *   7. Halal promise
 *   8. Edhi Foundation
 *   9. Heritage footnote
 *  10. Final CTA
 */
export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <BigIdea />
        <ThreePathways />
        <ClinicalStrip />
        <CyclePhases />
        <SocialProof />
        <HalalPromise />
        <EdhiFoundation />
        <HeritageFootnote />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
