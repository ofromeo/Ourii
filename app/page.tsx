import MovingCarousel from "@/components/MovingCarousel"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bold } from "lucide-react"
import Link from "next/link"
import { StarfieldBackground } from "@/components/ui/starfield"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <StarfieldBackground>
        <ScrollArea className={"w-full h-full"}>
        <main className="flex-1">
        
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-pink-500 mb-6 text-6xl font-bold">
              The agency that achieves greatness
            </h1>
            <p className="text-white mb-10 text-xl">
              Begin a journey something that will be bigger than yourself
            </p>
            <div className="flex flex-col items-center gap-4">
                <Link href="https://form.typeform.com/to/Zi54VlLd">
                <Button size="lg" className="h-12 px-8 text-lg font-medium">
                  start now 
                  <ArrowRight className="ml-2"/></Button>
                </Link>
                <p className="text-sm text-muted-foreground">
                  real money. real people. and real experience.
                </p>
            </div>
            <div className="flex flex-col items-center gap-4 p-8">
              <h1 className="mb-6 text-6xl font-bold text-pink-500 text-center">
                Who are we?
              </h1>
              <p className="text-white mb-10 text-xl">
                We are <strong>Ourii</strong>. After 5 years of being in the social media business we've achieved some crazy things. Over <strong>$10 Million</strong> made for clients. Whether you're a beginner or already have some traction, there is always a place for you. 
              </p>
            </div>
            <MovingCarousel />
          </div>
        </section>
      </main>
        </ScrollArea>
      </StarfieldBackground>
      
      
      
    </div>
  )
}

