"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { OutlineButton } from "./Button";

export default function Services() {
  return (
    <div className="bg-primary relative flex justify-center p-6 pt-12">
      <div className="flex flex-wrap justify-evenly w-5/6 gap-y-6">

        {/* CARD 1 */}
        <Card
          className="
            rounded-3xl mx-auto w-full max-w-sm
            bg-[linear-gradient(80deg,#92400E_0%,#B45309_40%,#D97706_75%,#F59E0B_100%)]

            opacity-0 animate-fade-up animate-delay-200

            transition-all duration-300
            hover:-translate-y-2 hover:scale-[1.02]
            hover:shadow-[0_18px_40px_rgba(180,83,9,0.35)]
          "
        >
          <CardHeader>
            <CardTitle className="text-primary text-center font-bold">
              Match Your Kundali
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center text-secondary">
            Check Kundali Compatibility for Harmony
          </CardContent>
        </Card>

        {/* CARD 2 */}
        <Card
          className="
            rounded-3xl mx-auto w-full max-w-sm
            bg-[linear-gradient(80deg,#92400E_0%,#B45309_40%,#D97706_75%,#F59E0B_100%)]

            opacity-0 animate-fade-up animate-delay-400

            transition-all duration-300
            hover:-translate-y-2 hover:scale-[1.02]
            hover:shadow-[0_18px_40px_rgba(180,83,9,0.35)]
          "
        >
          <CardHeader>
            <CardTitle className="text-primary text-center font-bold">
              SunSigns Compatibility
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center text-secondary">
            Know how to build relationship based on your personality
          </CardContent>
        </Card>

        {/* CARD 3 */}
        <Card
          className="
            rounded-3xl mx-auto w-full max-w-sm
            bg-[linear-gradient(80deg,#92400E_0%,#B45309_40%,#D97706_75%,#F59E0B_100%)]

            opacity-0 animate-fade-up animate-delay-600

            transition-all duration-300
            hover:-translate-y-2 hover:scale-[1.02]
            hover:shadow-[0_18px_40px_rgba(180,83,9,0.35)]
          "
        >
          <CardHeader>
            <CardTitle className="text-primary text-center font-bold">
              Consult Astrologer
            </CardTitle>
            <CardDescription className="text-center text-secondary">
              An Insightful Session Can Give you direction in Your Life
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <OutlineButton onClick={() => {}}>
              Talk To Astrologer
            </OutlineButton>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}