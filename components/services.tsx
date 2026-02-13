import Image from "next/image"

const businessServices = [
  {
    title: "Custom Bookkeeping",
    description:
      "From monthly reconciliations to financial reporting, we keep your books clean so you can make smarter decisions.",
  },
  {
    title: "Business Tax Preparation",
    description:
      "We maximize your deductions and ensure you stay compliant with federal and state regulations.",
  },
  {
    title: "Corporate Notary Services",
    description:
      "Convenient notarization for contracts, affidavits, and corporate filings.",
  },
]

const individualServices = [
  {
    title: "Personal Tax Preparation",
    description:
      "Simple W-2s or complex itemized returns — we dig deep to find every credit you deserve.",
  },
  {
    title: "Tax Planning",
    description:
      "Don't just file; plan ahead. We help you understand how life changes affect your tax liability.",
  },
  {
    title: "General Notary Public",
    description:
      "Trusted witnessing for wills, power of attorney, real estate documents, and more.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Our Services
        </p>

        {/* Business services — image left, list right */}
        <div className="mt-10 flex flex-col gap-12 md:flex-row md:gap-16 items-center">
          <div className="md:w-1/2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/services-meeting.jpg"
                alt="Business consultation meeting"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-foreground/10" />
            </div>
          </div>

          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl text-balance">
              For Businesses
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {"Running a business is hard work. Managing the finances shouldn't be."}
            </p>

            <ul className="mt-8 flex flex-col gap-6">
              {businessServices.map((service) => (
                <li key={service.title} className="flex gap-4">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-gold" />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-20 h-px bg-border" />

        {/* Individual services — list left, decorative right */}
        <div className="flex flex-col-reverse gap-12 md:flex-row md:gap-16 items-center">
          <div className="md:w-1/2">
            <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl text-balance">
              For Individuals
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Keep more of what you earn and protect your legal documents.
            </p>

            <ul className="mt-8 flex flex-col gap-6">
              {individualServices.map((service) => (
                <li key={service.title} className="flex gap-4">
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-1/2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-foreground">
              <div className="flex h-full flex-col items-center justify-center p-10 text-center">
                <span className="mb-4 inline-block h-px w-12 bg-gold" />
                <p className="font-serif text-2xl text-background md:text-3xl text-balance leading-snug">
                  {"\"Every client deserves a plan built around their life — not someone else's.\""}
                </p>
                <span className="mt-4 inline-block h-px w-12 bg-gold" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
