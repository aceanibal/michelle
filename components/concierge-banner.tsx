import { Headset, Clock, Shield, Sparkles } from "lucide-react"

const promises = [
  {
    icon: Headset,
    label: "Always Available",
  },
  {
    icon: Clock,
    label: "Same-Day Responses",
  },
  {
    icon: Shield,
    label: "Complete Confidentiality",
  },
  {
    icon: Sparkles,
    label: "Tailored Approach",
  },
]

export function ConciergeBanner() {
  return (
    <section className="border-y border-border bg-card py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-6 text-center text-sm font-semibold uppercase tracking-widest text-gold">
          Your Personal Financial Concierge
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {promises.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3"
            >
              <item.icon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
