import Hero from '@/components/sections/Hero';
import Urgency from '@/components/sections/Urgency';
import Content from '@/components/sections/Content';
import TargetAudience from '@/components/sections/TargetAudience';
import Authority from '@/components/sections/Authority';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import CTAFinal from '@/components/sections/CTAFinal';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <div id="form-section">
        <Hero />
      </div>
      <Urgency />
      <Content />
      <TargetAudience />
      <Authority />
      <Testimonials />
      <FAQ />
      <CTAFinal />
      <Footer />
    </main>
  );
}

