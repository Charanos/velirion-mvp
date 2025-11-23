import { HeroSection } from "@/components/marketing/hero-section";
import { EcosystemOverview } from "@/components/marketing/ecosystem-overview";
import { TokenDeepDive } from "@/components/marketing/token-deep-dive";
import { PresaleSection } from "@/components/marketing/presale-section";
import { StakingSection } from "@/components/marketing/staking-section";
import { ReferralSection } from "@/components/marketing/referral-section";
import { DAOSection } from "@/components/marketing/dao-section";
import { RoadmapSection } from "@/components/marketing/roadmap-section";
import { TokenomicsSection } from "@/components/marketing/tokenomics-section";
import { SecuritySection } from "@/components/marketing/security-section";
import { AppPreviewSection } from "@/components/marketing/app-preview-section";
import { CommunitySection } from "@/components/marketing/community-section";
import { FinalCTASection } from "@/components/marketing/final-cta-section";
import { MarketingLayout } from "@/components/marketing/marketing-layout";

export default function HomePage() {
  return (
    <MarketingLayout>
      <HeroSection />
      <EcosystemOverview />
      <TokenDeepDive />
      <PresaleSection />
      <StakingSection />
      <ReferralSection />
      <DAOSection />
      <RoadmapSection />
      <TokenomicsSection />
      <SecuritySection />
      <AppPreviewSection />
      <CommunitySection />
      <FinalCTASection />
    </MarketingLayout>
  );
}
