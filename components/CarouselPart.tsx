import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import zodiac from "@/lib/zodiac.json"

export default function CarouselSpacing() {
  return (
    <div className="bg-primary relative w-full flex justify-center py-4 px-6 pt-14">
    <Carousel className="w-5/6">
    <CarouselContent className="-ml-1">
        {zodiac.map((sign) => (
          <CarouselItem
            key={sign.id}
            className="basis-1/2 pl-2 lg:basis-1/4"
          >
            <div className="p-1">
              <Card className="rounded-4xl border border-amber-200 bg-secondary backdrop-blur-sm hover:shadow-xl transition-all duration-300">
                
                <CardContent className="flex flex-col gap-4 aspect-square items-center justify-center">                  
                  <div className="text-6xl text-accent">
                    {sign.icon}
                  </div>
                  <span className="text-lg font-bold text-body">
                    {sign.name}
                  </span>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
    </div>
  )
}
