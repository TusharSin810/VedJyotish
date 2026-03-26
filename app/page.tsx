import CarouselPart from "@/components/CarouselPart";
import HeroSection from "@/components/Hero";
import Prediction from "@/components/Prediction";
import Services from "@/components/Services";

export default function Home() {
  return (
    <div className="w-full h-full bg-[linear-gradient(180deg,#F59E0B_0%,#FDE68A_10%,#FEF3C7_30%,#FDF6E3_100%)]">
      <HeroSection />
      <Prediction />
      <CarouselPart />
      <Services />
    </div>
  );
}
