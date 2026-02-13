import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-20">
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        className="object-cover"
        priority
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-foreground/75" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-4 py-1.5 text-sm text-background/80 backdrop-blur-sm">
          <span className="inline-block h-2 w-2 rounded-full bg-gold" />
          Tax &middot; Bookkeeping &middot; Notary
        </div>

        <h1 className="font-serif text-4xl leading-tight tracking-tight text-background sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          Financial Clarity, Tailored Specifically to You.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-background/80 md:text-xl text-pretty">
          {"Expert Tax Preparation, Bookkeeping, and Notary services for individuals and small businesses. We don't do \"one-size-fits-all.\""}
        </p>

        <div className="mt-10">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 text-base bg-gold text-gold-foreground hover:bg-gold/90"
          >
            <a href="#contact">
              Book Your Free 15-Minute Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
