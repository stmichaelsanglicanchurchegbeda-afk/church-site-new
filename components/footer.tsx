import Link from "next/link"
import { Cross, Facebook, Instagram, Youtube } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#events", label: "Events" },
  { href: "#contact", label: "Contact" },
]

const serviceTimes = [
  { day: "Sunday Service", time: "8:00 AM" },
  { day: "Wednesday (Ebenezer Hour)", time: "6:00 PM" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Church Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Cross className="h-8 w-8 text-primary-foreground" />
              <span className="font-bold text-xl">St. Michael&apos;s</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Citadel of Peace Where Jesus Reigns. A welcoming community of faith 
              in Egbeda, Lagos.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.facebook.com/saintmichaelsegbeda"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook - Saint Michaels Egbeda"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Service Times</h3>
            <ul className="space-y-3">
              {serviceTimes.map((service, index) => (
                <li key={index} className="text-background/70">
                  <span className="block font-medium text-background">{service.day}</span>
                  <span className="text-sm">{service.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <address className="not-italic space-y-3 text-background/70">
              <p>St. Michael&apos;s Anglican Church</p>
              <p>Egbeda, Lagos, Nigeria</p>
              <p>Email: saintmichaelschurchegbeda78@gmail.com</p>
              <p>Phone: 08037210209</p>
              <p>Phone: 09127625539</p>
            </address>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm">
              {new Date().getFullYear()} St. Michael&apos;s Anglican Church Egbeda. All rights reserved.
            </p>
            <p className="text-background/60 text-sm">
              Citadel of Peace Where Jesus Reigns
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
