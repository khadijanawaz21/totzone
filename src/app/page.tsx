import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { FeaturedTutors } from '@/components/sections/FeaturedTutors';
import { WhySection } from '@/components/sections/WhySection';
import { SubjectCategories } from '@/components/sections/SubjectCategories';
import { SocialProof } from '@/components/sections/SocialProof';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main" className="pb-20 md:pb-0">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <FeaturedTutors />
        <WhySection />
        <SubjectCategories />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
