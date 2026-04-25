import { Calendar, Clock, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const events = [
  {
    title: "Sunday Service",
    day: "Every Sunday",
    time: "8:00 AM",
    location: "Main church",
    description: "Join us for worship, praise, and the Word of God. All are welcome to experience the presence of the Lord.",
    featured: true,
  },
  {
    title: "Ebenezer Hour",
    day: "Every Wednesday",
    time: "6:00 PM",
    location: "Main church",
    description: "A time of fervent prayer and intercession. Come and seek the face of God with us.",
    featured: true,
  },
]

export function EventsSection() {
  return (
    <section id="events" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Weekly Programs
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Join Us in Worship & Fellowship
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We have various programs throughout the week designed to help you grow spiritually
            and connect with our church family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <Card
              key={index}
              className={`overflow-hidden transition-all duration-300 hover:shadow-xl ${event.featured
                ? "border-primary/30 bg-gradient-to-br from-primary/5 to-transparent"
                : "border-border"
                }`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-bold text-foreground">
                    {event.title}
                  </CardTitle>
                  {event.featured && (
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{event.description}</p>
                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-foreground font-medium">{event.day}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{event.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
