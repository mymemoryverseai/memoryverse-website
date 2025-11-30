import Head from 'next/head';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { Examples } from '@/components/home/Examples';
import { Pricing } from '@/components/home/Pricing';
import { CTA } from '@/components/home/CTA';

export default function Home() {
  return (
    <>
      <Head>
        <title>MemoryVerse | Transforme suas memórias em filmes</title>
        <meta name="description" content="Transformamos suas memórias em filmes emocionantes com IA. Dê vida às suas fotos e vídeos antigos com narrativas cinematográficas." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.svg" />
      </Head>

      <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-primary">
        <Header />

        <main>
          <Hero />
          <HowItWorks />
          <Examples />
          <Pricing />
          <CTA />
        </main>

        <Footer />
      </div>
    </>
  );
}
