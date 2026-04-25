import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Clock, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20"
    >
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
        <div className="text-center">
          {/* SMACE Logo */}
          <div className="flex justify-center mb-12">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SMACE%20%281%29%20%281%29-jrlqGHZ6iBBJZkSXM5oaPKa6xsJpZb.png"
              alt="St. Michael's Anglican Church Egbeda Logo"
              width={200}
              height={200}
              className="h-48 w-48"
            />
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
            St. Michael&apos;s Anglican
            <span className="block text-primary">Church Egbeda</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            Citadel of Peace Where Jesus Reigns. Come as you are and experience the love of Christ in our community.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="#contact">Visit Us This Sunday</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8">
              <Link href="#about">Learn More</Link>
            </Button>
          </div>

          {/* Service Times Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 p-4 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Sunday Service</p>
                <p className="text-muted-foreground">8:00 AM</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 p-4 rounded-xl bg-card border border-border">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">Location</p>
                <p className="text-muted-foreground">Egbeda, Lagos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
