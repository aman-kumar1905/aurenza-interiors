import { Clock, Mail, MapPin, ArrowUpRight } from 'lucide-react'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#process', label: 'Process' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory px-6 md:px-12 pt-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <p className="font-serif text-2xl mb-2">AURENZA INTERIORS</p>
          <p className="font-sans text-sm text-ivory/60">Interior Architecture &amp; Design</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-col gap-3 font-sans text-sm text-ivory/70">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-ivory transition-colors duration-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 font-sans text-sm text-ivory/70">
          <a
            href="mailto:hello@aurenzainteriors.com"
            className="flex items-center gap-2 hover:text-ivory transition-colors duration-300"
          >
            <Mail size={16} aria-hidden="true" /> hello@aurenzainteriors.com
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" /> Ranchi, Jharkhand, India
          </span>
          <span className="flex items-center gap-2">
            <Clock size={16} aria-hidden="true" /> Mon – Sat, 10:00 AM – 6:30 PM IST
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pr-0 md:pr-20">
        <p className="font-sans text-xs text-ivory/40">
          &copy; 2026 AURENZA INTERIORS. Demo presentation site — content and
          photography are placeholders.
        </p>

        <a
          href="https://webnudge-site.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-ivory/20 bg-ivory/5 px-3.5 py-1.5 font-sans text-xs text-ivory/75 hover:border-champagne hover:text-champagne transition-colors duration-300"
        >
          <span>Interactive AI Lead Engine Demo by WebNudge</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
