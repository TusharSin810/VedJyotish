import CarouselPart from "@/components/CarouselPart";
import HeroSection from "@/components/Hero";
import Prediction from "@/components/Prediction";
import Services from "@/components/Services";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Prediction />
      <CarouselPart />
      <Services />
    </div>
  );
}
