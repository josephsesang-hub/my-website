import Image from "next/image"
import { Quote } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/governor-umo-eno.jpg"
                alt="Governor Pastor Umo Eno addressing the people"
                fill
                className="object-cover object-top"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>
            
            {/* Quote Card */}
            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card p-6 rounded-2xl shadow-xl border border-border max-w-xs">
              <Quote className="w-8 h-8 text-primary/30 mb-2" />
              <p className="text-foreground font-medium italic text-sm leading-relaxed">
                {"\"Together, we will build a prosperous Akwa Ibom where every citizen thrives.\""}
              </p>
              <p className="text-primary font-semibold mt-3 text-sm">— Pastor Umo Eno</p>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -z-10 top-6 left-6 w-full h-full rounded-3xl border-2 border-primary/20" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-primary uppercase tracking-widest text-sm font-medium mb-4">
              About the Governor
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              A Leader Committed to Service
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                His Excellency Pastor Umo Eno assumed office as the Governor of Akwa Ibom State 
                on May 29, 2023, bringing a wealth of experience in leadership, business, and 
                pastoral ministry to the highest office in the state.
              </p>
              <p>
                Guided by his deep faith and commitment to public service, Governor Eno has 
                launched the ambitious A.R.I.S.E Agenda — a comprehensive development blueprint 
                focused on Agriculture, Rural Development, Infrastructure, Security, and Education.
              </p>
              <p>
                Under his administration, Akwa Ibom State has witnessed remarkable progress, 
                with 76% of the 2026 budget dedicated to capital projects that directly impact 
                the lives of citizens. His leadership has earned multiple {"\""}Governor of the Year{"\""} 
                awards, recognizing the transformative impact of his governance.
              </p>
            </div>

            {/* Achievements Quick Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-border">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">76%</p>
                <p className="text-sm text-muted-foreground mt-1">Capital Expenditure</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">Multiple</p>
                <p className="text-sm text-muted-foreground mt-1">Governor of the Year Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
