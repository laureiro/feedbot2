import { component$ } from '@builder.io/qwik';
import { type DocumentHead } from '@builder.io/qwik-city';
import { HeroSection } from '../components/sections/HeroSection';
import { ProblemSection } from '../components/sections/ProblemSection';
import { HowItWorks } from '../components/sections/HowItWorks';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { PricingSection } from '../components/sections/PricingSection';
import { FaqSection } from '../components/sections/FaqSection';
import { CtaSection } from '../components/sections/CtaSection';

export default component$(() => {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorks />
      <BenefitsSection />
      <PricingSection />
      <FaqSection />
      <CtaSection />
    </>
  );
});

export const head: DocumentHead = {
  title: 'FeedBot - Convierte clientes satisfechos en reseñas',
  meta: [
    {
      name: 'description',
      content: 'FeedBot captura el feedback de tus clientes vía WhatsApp y redirige a los satisfechos a Google. Gestiona tu reputación online de forma inteligente.',
    },
  ],
};
