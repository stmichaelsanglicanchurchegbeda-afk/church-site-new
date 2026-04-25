import Image from "next/image"
import { ImageIcon } from "lucide-react"

const galleryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1ONckEP5OqMpGx7es9rBTMe8ywTRIc.png",
    alt: "Ebenezer Hour - Pastor preaching at the altar",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kV7MoHBH3sJFbTJSxWgMNTkonUEPeS.png",
    alt: "Ebenezer Hour - Pastor at the desk",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Cve7o649HY9YwDN4JsHv50ykAz3UhW.png",
    alt: "Father's Day Service - Congregation members in white robes",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dxLBLpMOlMnUQKJjNUgbB6WjsCJMIQ.png",
    alt: "Father's Day Service - Church members gathered in worship",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VkUDzuTq6MIBl0cX9e1ptlB9KYiNsi.png",
    alt: "Clergy member speaking during service",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AOsUgL8ZHc1T2HlYof4GgZk5TkZjhI.png",
    alt: "Clergy in worship with hands raised during service",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-chsor8TGMvQkLUoGu8ZoZvbr0rDgCR.jpeg",
    alt: "Church sanctuary interior with golden cross and altar",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Hn9k3sEIeAyTe1Ph6N5NobdBNVQr43.png",
    alt: "Children's program - Speaker engaging with young members",
  },
]

const placeholderCount = 0

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Moments
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Gallery
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Capturing the beautiful moments of worship, fellowship, and community at St. Michael&apos;s Anglican Church.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden relative group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
          {[...Array(placeholderCount)].map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="aspect-square rounded-lg bg-muted border-2 border-dashed border-border flex flex-col items-center justify-center gap-3 transition-colors hover:border-primary/50 hover:bg-muted/80"
            >
              <ImageIcon className="h-10 w-10 text-muted-foreground/50" />
              <span className="text-sm text-muted-foreground/70">Coming Soon</span>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            More photos coming soon...
          </p>
        </div>
      </div>
    </section>
  )
}
