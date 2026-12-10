import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"

const socialLinks = [
  {
    label: "YouTube",
    href: "https://youtube.com/@prarambhapath?si=wQcjubXc9SCucgBF",
    hoverBg: "hover:bg-red-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="Hi M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/prarambha_path",
    hoverBg: "hover:bg-pink-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    label: "Spotify",
    href: "https://open.spotify.com/show/20Ah469M6xBubEMBiBZt3Y?si=lYsRyCnkQF6D5QFA04briA",
    hoverBg: "hover:bg-green-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
]

const quickLinks = [
  { href: "/#about", label: "About Us" },
  { href: "/#vision", label: "Our Vision" },
  { href: "/#journey", label: "Our Journey" },
  { href: "/faculties", label: "Acharya Mandal" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
  { href: "/join", label: "Join Us" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* Subtle top border glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/50 to-transparent" />

      {/* Background orbs */}
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sky/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl ring-1 ring-white/10">
                <Image src="/logo.jpeg" alt="P.P.E.S. Logo" width={40} height={40} className="object-cover" />
              </div>
              <div>
                <span className="text-base font-bold tracking-tight font-display">
                  P.P.E.S.
                </span>
                <p className="text-[10px] text-white/40 font-medium tracking-wider">Since 2024</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Prarambha Path Educational Services — Empowering students in Mencurem, Bicholim through
              experiential learning, Gurukul values, and holistic growth.
            </p>

            {/* Social Icons */}
            <div className="mt-6">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-gold">
                Follow Us
              </p>
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-white/70 transition-all duration-300 ${s.hoverBg} hover:text-white hover:scale-105 hover:shadow-lg`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-gold">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1.5 text-sm text-white/50 transition-all duration-200 hover:text-gold"
                  >
                    <span className="h-px w-3 rounded-full bg-white/20 transition-all group-hover:w-5 group-hover:bg-gold" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-gold">
              Contact
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky/10 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-sky" />
                </div>
                <span className="text-sm text-white/55 leading-relaxed">
                  Mencurem, Bicholim, Goa
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky/10 mt-0.5">
                  <Mail className="h-3.5 w-3.5 text-sky" />
                </div>
                <a
                  href="mailto:prarambhpath4444@gmail.com"
                  className="text-sm text-white/55 transition-colors hover:text-gold leading-relaxed"
                >
                  prarambhpath4444@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky/10 mt-0.5">
                  <Phone className="h-3.5 w-3.5 text-sky" />
                </div>
                <a
                  href="tel:+919689858940"
                  className="text-sm text-white/55 transition-colors hover:text-gold"
                >
                  +91 96898 58940
                </a>
              </li>
            </ul>
          </div>

          {/* Listen & Watch */}
          <div>
            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-widest text-gold">
              Listen &amp; Watch
            </h3>
            <div className="flex flex-col gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 transition-all duration-200 hover:bg-white/10 hover:translate-x-1"
                >
                  <span className="text-white/50 transition-colors group-hover:text-white">
                    {s.icon}
                  </span>
                  <span className="text-sm text-white/55 transition-colors group-hover:text-gold">
                    {s.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <p className="text-xs text-white/30">
              &copy; {new Date().getFullYear()} Prarambha Path Educational Services. All rights reserved.
            </p>
            <p className="text-xs text-white/30">
              MSME Registered &middot; Udyam No. UDYAM-GA-01-0062293
            </p>
          </div>
          <p className="text-xs text-white/20">
            A student-led initiative from Mencurem, Bicholim, Goa
          </p>
        </div>
      </div>
    </footer>
  )
}
