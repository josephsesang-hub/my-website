import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/akwa-ibom-landscape.jpg"
          alt="Akwa Ibom State landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50" />
      </div>

      {/* Decorative pattern */}
      <div className="absolute inset-0 z-[1] opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary-foreground text-sm font-medium">Governor of Akwa Ibom State</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6">
              <span className="block">His Excellency</span>
              <span className="block mt-2 text-primary">Pastor Umo Eno</span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Leading Akwa Ibom State towards prosperity through the transformative A.R.I.S.E Agenda — 
              Agriculture, Rural Development, Infrastructure, Security, and Education.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 h-14 px-8 text-base">
                Explore the A.R.I.S.E Agenda
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2 h-14 px-8 text-base">
                <Play className="h-4 w-4 fill-current" />
                Watch Introduction
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-primary-foreground/20">
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">₦1.58T</p>
                <p className="text-sm text-primary-foreground/60 mt-1">2026 Budget</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">76%</p>
                <p className="text-sm text-primary-foreground/60 mt-1">Capital Projects</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold text-primary">5.5M+</p>
                <p className="text-sm text-primary-foreground/60 mt-1">Citizens Served</p>
              </div>
            </div>
          </div>

          {/* Governor Image */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-72 h-80 sm:w-80 sm:h-96 md:w-[400px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/30">
                <Image
                  src="/images/governor-umo-eno.jpg"
                  alt="His Excellency Pastor Umo Eno, Governor of Akwa Ibom State"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-card px-6 py-4 rounded-2xl shadow-xl border border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Since May 2023</p>
                <p className="text-foreground font-semibold">Executive Governor</p>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
              
              {/* Pattern accent */}
              <div className="absolute -z-10 top-4 right-4 w-full h-full rounded-3xl border-2 border-primary/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-primary-foreground/60 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
