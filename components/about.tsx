import Image from "next/image"

export function About() {
  return (
    <section id="about" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-12 md:flex-row md:gap-16 items-center">
          {/* Portrait image */}
          <div className="md:w-5/12">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/about-portrait.jpg"
                alt="[Your Name] — financial professional"
                fill
                className="object-cover"
              />
              {/* Gold accent corner */}
              <div className="absolute bottom-0 left-0 h-24 w-24 border-b-4 border-l-4 border-gold rounded-bl-2xl" />
            </div>
          </div>

          {/* Text content */}
          <div className="flex flex-col gap-6 md:w-7/12">
            <p className="text-sm font-semibold uppercase tracking-widest text-gold">
              Trust & Experience
            </p>
            <h2 className="font-serif text-3xl tracking-tight text-foreground md:text-4xl lg:text-5xl text-balance">
              About [Your Name]
            </h2>
            <p className="text-lg font-medium text-foreground leading-relaxed">
              More Than Just a Number Cruncher.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              When you hire a financial professional, you are trusting them with
              your livelihood. I take that responsibility seriously.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I founded [Your Business Name] because I saw a gap in the market: clients
              were being treated like transactions rather than people. I realized
              that the best financial results come from understanding the person
              behind the portfolio.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              With [Number] years of experience and a background as a [Insert Credential,
              e.g., CPA, Enrolled Agent, Certified Bookkeeper], I combine technical
              precision with a personal touch. I pride myself on being accessible,
              transparent, and thorough. When you work with me, you {"aren't"} getting
              passed off to a junior associate — you get my dedicated attention and expertise.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              My goal is simple: to take the stress of paperwork off your plate
              so you can focus on what matters most to you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
