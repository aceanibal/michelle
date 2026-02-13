import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <span className="font-serif text-xl text-background tracking-tight">
              [Your Business Name]
            </span>
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-3 text-sm text-background/60">
                <Mail className="h-4 w-4 text-gold" />
                [Your Email Address]
              </li>
              <li className="flex items-center gap-3 text-sm text-background/60">
                <Phone className="h-4 w-4 text-gold" />
                [Your Phone Number]
              </li>
              <li className="flex items-center gap-3 text-sm text-background/60">
                <MapPin className="h-4 w-4 text-gold" />
                [City, State / Remote]
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <a href="#philosophy" className="text-sm text-background/60 transition-colors hover:text-background">
              About
            </a>
            <a href="#services" className="text-sm text-background/60 transition-colors hover:text-background">
              Services
            </a>
            <a href="#about" className="text-sm text-background/60 transition-colors hover:text-background">
              About Me
            </a>
            <a href="#contact" className="text-sm text-background/60 transition-colors hover:text-background">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-background/10 pt-6">
          <p className="text-xs text-background/40">
            {"Copyright \u00A9 2024. All Rights Reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}
