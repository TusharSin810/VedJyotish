"use client"
import dynamic from "next/dynamic";
import Navbar from "./Navbar";
import CelestialWheel from "./Celestialwheel";
import HeroStats from "./HeroStats";
import { PrimaryButton } from "./Button";

const StarCanvas = dynamic(() => import("./Star"), { ssr: false });

export default function HeroSection() {
  return (
    <section
      className="relative w-full pb-10 flex flex-col bg-[linear-gradient(180deg,#F59E0B_0%,#FDE68A_40%,#FEF3C7_75%,#FDF6E3_100%)]"
    >
      <StarCanvas />
      <Navbar />
      <div
        className="relative flex flex-col items-center px-6 pb-10 flex-1"
        style={{ zIndex: 10 }}
      >
        <h1
          className="text-amber-900 text-2xl md:text-3xl font-bold text-center max-w-120 leading-snug"
          style={{
            fontFamily: "Georgia, serif",
            textShadow: "0 1px 0 rgba(255,255,255,0.6)",
            animation: "fadeUp .8s ease both .2s",
            opacity: 0,
          }}
        >
          Get Clarity, Guidance and Peace of Mind
        </h1>

        <div
         className="md:mt-5 md:mb-5 flex justify-center"
          style={{
            animation: "fadeUp .8s ease both .4s",
            opacity: 0,
          }}
        >
          <div className="md:scale-120 origin-center">
            <CelestialWheel />
          </div>  
          
        </div>

        <p
          className="text-amber-800 text-sm italic tracking-widest text-center mt-2"
          style={{ animation: "fadeUp .8s ease both .6s", opacity: 0 }}
        >
          "Your journey isn't random — it's written in the stars."
        </p>

        <div style={{ animation: "fadeUp .8s ease both .75s", opacity: 0 }} className="m-2">
          <HeroStats />
        </div>

          <PrimaryButton onClick={() => {}}>
            Explore Our Services
          </PrimaryButton>
          
      </div>
    </section>
  );
}