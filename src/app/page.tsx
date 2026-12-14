import { Faq } from "@/features/site/components/Faq";
import { Fit } from "@/features/site/components/Fit";
import { Footer } from "@/features/site/components/Footer";
import { GiftPopup } from "@/features/site/components/GiftPopup";
import { Header } from "@/features/site/components/Header";
import { Hero } from "@/features/site/components/Hero";
import { LeadMagnet } from "@/features/site/components/LeadMagnet";
import { Offers } from "@/features/site/components/Offers";
import { VideoCarousel } from "@/features/site/components/VideoCarousel";

export default function Home() {
  return (
    <div className="overflow-x-clip bg-night font-archivo tracking-[0.01em] text-white [color-scheme:dark]">
      <Header />
      <main>
        <Hero />
        <VideoCarousel />
        <LeadMagnet />
        <Offers />
        <Fit />
        <Faq />
      </main>
      <Footer />
      <GiftPopup />
    </div>
  );
}
