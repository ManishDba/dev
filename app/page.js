import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import GulabJalFeature from "@/components/GulabJalFeature";
import ProductBenefits from "@/components/ProductBenefits";
import WhyChoose from "@/components/WhyChoose";
import ProcessTimeline from "@/components/ProcessTimeline";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStory />
      <GulabJalFeature />
      <ProductBenefits />
      <WhyChoose />
      <ProcessTimeline />
      <CTASection />
    </>
  );
}
