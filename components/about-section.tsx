export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Citadel of Peace Where Jesus Reigns
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            St. Michael&apos;s Anglican Church Egbeda is a vibrant community of believers 
            dedicated to worship, fellowship, and service. For decades, we have been a 
            beacon of hope and faith in our community, sharing the transformative message 
            of Jesus Christ.
          </p>
        </div>

        {/* Vision Statement */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary to-accent text-primary-foreground text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Vision</h3>
          <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto text-pretty">
            To be leading the Diocese in the Church of Nigeria in preparing this nation 
            for the second coming of the Lord Jesus Christ.
          </p>
        </div>
      </div>
    </section>
  )
}
