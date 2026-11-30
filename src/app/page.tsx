import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { ContactIntentProvider } from '@/context/ContactIntent';
import { getPlans, getReviews, isDemoMode } from '@/lib/api';
import { Contact } from '@/sections/Contact/Contact';
import { Features } from '@/sections/Features/Features';
import { Hero } from '@/sections/Hero/Hero';
import { HowItWorks } from '@/sections/HowItWorks/HowItWorks';
import { Plans } from '@/sections/Plans/Plans';
import { Reviews } from '@/sections/Reviews/Reviews';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [plans, reviews] = await Promise.all([getPlans(), getReviews()]);
  const demo = isDemoMode();

  return (
    <>
      <Nav />
      <main id="topo">
        <ContactIntentProvider>
          <Hero />
          <HowItWorks />
          <Features />
          <Plans plans={plans} demo={demo} />
          <Reviews reviews={reviews} demo={demo} />
          <Contact plans={plans} demo={demo} />
        </ContactIntentProvider>
      </main>
      <Footer />
    </>
  );
}
