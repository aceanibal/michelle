import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-16 text-center md:px-16 md:py-24">
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              {"Let's Connect"}
            </p>

            <h2 className="mt-4 font-serif text-3xl tracking-tight text-background md:text-4xl lg:text-5xl text-balance">
              Ready to get organized?
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-background/70">
              {"Not sure exactly what you need? Let's talk. Since every client is different, the best way to start is a conversation. Let's discuss your current situation and see how I can help."}
            </p>

            <div className="mt-10">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 text-base bg-gold text-gold-foreground hover:bg-gold/90"
              >
                <a href="#">
                  Book Your Free 15-Minute Discovery Call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
