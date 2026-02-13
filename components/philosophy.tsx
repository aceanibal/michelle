import { Separator } from "@/components/ui/separator"

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 md:flex-row md:gap-16 items-start">
          {/* Left column */}
          <div className="md:w-2/5 flex-shrink-0">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              The Philosophy
            </p>
            <h2 className="mt-4 font-serif text-3xl tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              Why We Are Different
            </h2>
            <Separator className="mt-6 w-16 bg-gold" />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6 md:w-3/5">
            <p className="text-lg font-medium text-foreground leading-relaxed">
              Numbers are universal, but your situation is unique.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Many firms try to fit you into a pre-existing box. At [Your Business Name], we believe that
              every customer is different. Whether you are a freelancer navigating
              your first tax season, an established business looking to streamline
              bookkeeping, or a family needing urgent notary services, we build
              our process around your specific needs.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {"We don't just process your data; we partner with you to ensure accuracy, compliance, and peace of mind."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
