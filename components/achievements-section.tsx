import { TrendingUp, Award, Building, Users, Plane, TreePine } from "lucide-react"

const achievements = [
  {
    icon: TrendingUp,
    title: "Record Budget Allocation",
    value: "₦1.584 Trillion",
    description: "2026 state budget with 76% dedicated to capital projects for infrastructure and development.",
  },
  {
    icon: Award,
    title: "Governor of the Year",
    value: "Multiple Awards",
    description: "Recognized nationally for outstanding governance and transformative leadership.",
  },
  {
    icon: Building,
    title: "Infrastructure Projects",
    value: "200+ Projects",
    description: "Roads, bridges, and public facilities constructed and rehabilitated across the state.",
  },
  {
    icon: TreePine,
    title: "Arise Park & Resort",
    value: "Flagship Project",
    description: "A world-class recreational and tourism destination under development.",
  },
  {
    icon: Plane,
    title: "Airport Expansion",
    value: "Ongoing",
    description: "Modernizing Ibom International Airport to boost commerce and tourism.",
  },
  {
    icon: Users,
    title: "Rural Road Development",
    value: "1000+ km",
    description: "Connecting rural communities to markets and essential services.",
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary uppercase tracking-widest text-sm font-medium mb-4">
            Milestones & Impact
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Key Achievements
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Tangible results from the A.R.I.S.E Agenda transforming lives and 
            building a prosperous Akwa Ibom State.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="group relative bg-card rounded-3xl p-6 md:p-8 border border-border hover:border-primary/30 hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <achievement.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-5xl font-serif font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
                  {achievement.value}
                </p>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {achievement.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
