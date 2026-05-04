import Link from "next/link"

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "A.R.I.S.E Agenda", href: "#arise" },
    { label: "Achievements", href: "#achievements" },
    { label: "News", href: "#news" },
    { label: "Contact", href: "#contact" },
  ],
  government: [
    { label: "State Executive Council", href: "#" },
    { label: "Ministries", href: "#" },
    { label: "Agencies & Parastatals", href: "#" },
    { label: "Local Governments", href: "#" },
  ],
  resources: [
    { label: "Press Releases", href: "#" },
    { label: "Photo Gallery", href: "#" },
    { label: "Video Gallery", href: "#" },
    { label: "Documents", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">AK</span>
              </div>
              <div>
                <p className="font-semibold text-background font-serif">Akwa Ibom State</p>
                <p className="text-background/60 text-sm">Office of the Governor</p>
              </div>
            </div>
            <p className="text-background/70 leading-relaxed mb-6">
              Working together to build a prosperous and secure Akwa Ibom State 
              through the transformative A.R.I.S.E Agenda.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <p className="text-primary text-sm font-medium">
                Land of Promise
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-background mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Government */}
          <div>
            <h4 className="font-semibold text-background mb-6">Government</h4>
            <ul className="space-y-3">
              {footerLinks.government.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-background mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Akwa Ibom State Government. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-background/50 hover:text-primary text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-background/50 hover:text-primary text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-background/50 hover:text-primary text-sm transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
