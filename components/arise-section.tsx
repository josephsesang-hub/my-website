import Image from "next/image"
import { Leaf, Home, Building2, Shield, GraduationCap } from "lucide-react"

const ariseItems = [
  {
    letter: "A",
    title: "Agriculture",
    description: "Transforming Akwa Ibom into an agricultural powerhouse through modern farming techniques, empowering farmers, and ensuring food security for all citizens.",
    icon: Leaf,
    image: "/images/agriculture.jpg",
  },
  {
    letter: "R",
    title: "Rural Development",
    description: "Bridging the urban-rural divide by extending essential services, amenities, and opportunities to every corner of the state.",
    icon: Home,
    image: "/images/infrastructure.jpg",
  },
  {
    letter: "I",
    title: "Infrastructure",
    description: "Building world-class roads, bridges, airports, and facilities that connect communities and drive economic growth across the state.",
    icon: Building2,
    image: "/images/infrastructure.jpg",
  },
  {
    letter: "S",
    title: "Security",
    description: "Ensuring the safety of all residents through community policing initiatives, modern security infrastructure, and peaceful coexistence programs.",
    icon: Shield,
    image: "/images/akwa-ibom-landscape.jpg",
  },
  {
    letter: "E",
    title: "Education",
    description: "Investing in quality education for all, from primary schools to higher institutions, to build a skilled workforce for tomorrow.",
    icon: GraduationCap,
    image: "/images/education.jpg",
  },
]

export function AriseSection() {
  return (
    <section id="arise" className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary uppercase tracking-widest text-sm font-medium mb-4">
            The Development Blueprint
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            The A.R.I.S.E Agenda
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A comprehensive five-pillar strategy designed to transform Akwa Ibom State 
            into a prosperous, secure, and progressive society for all.
          </p>
        </div>

        {/* ARISE Letters Display */}
        <div className="flex justify-center gap-2 sm:gap-4 md:gap-6 mb-16">
          {ariseItems.map((item, index) => (
            <div 
              key={item.letter}
              className="group relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-xl sm:text-2xl md:text-3xl shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {item.letter}
              <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 text-xs text-muted-foreground transition-opacity whitespace-nowrap">
                {item.title}
              </span>
            </div>
          ))}
        </div>

        {/* ARISE Items */}
        <div className="space-y-8">
          {ariseItems.map((item, index) => (
            <div 
              key={item.title}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-card rounded-2xl overflow-hidden shadow-sm border border-border`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 relative aspect-video lg:aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-primary/20" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                  {item.letter}
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 p-6 md:p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
