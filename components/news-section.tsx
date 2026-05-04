import Image from "next/image"
import { ArrowRight, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

const newsItems = [
  {
    title: "Governor Eno Inaugurates New Healthcare Facilities Across the State",
    excerpt: "In a bid to improve healthcare delivery, His Excellency commissioned multiple primary healthcare centers in rural communities.",
    date: "April 15, 2026",
    image: "/images/infrastructure.jpg",
    category: "Healthcare",
  },
  {
    title: "Akwa Ibom Receives Commendation for Agricultural Revolution",
    excerpt: "The state&apos;s agricultural initiatives under the A.R.I.S.E Agenda have received national recognition for boosting food production.",
    date: "April 10, 2026",
    image: "/images/agriculture.jpg",
    category: "Agriculture",
  },
  {
    title: "New Educational Infrastructure Projects Unveiled",
    excerpt: "Governor Eno announces the construction of 50 new model schools across all local government areas.",
    date: "April 5, 2026",
    image: "/images/education.jpg",
    category: "Education",
  },
]

export function NewsSection() {
  return (
    <section id="news" className="py-20 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-primary uppercase tracking-widest text-sm font-medium mb-4">
              Latest Updates
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              News & Announcements
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2 w-fit">
            View All News
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="group bg-card rounded-3xl overflow-hidden border border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  {item.date}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed line-clamp-3">
                  {item.excerpt}
                </p>
                <Button variant="link" className="px-0 mt-4 text-primary gap-1 hover:gap-2 transition-all">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
