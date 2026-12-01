import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/content/profile"

export function ContactFooter() {
  const links = [
    { label: "Email", href: `mailto:${profile.email}`, detail: profile.email, Icon: Mail },
    ...profile.links.map(({ label, href }) => ({
      label,
      href,
      detail: label === "GitHub" ? "View my projects" : "Connect with me",
      Icon: label === "GitHub" ? Github : Linkedin,
    })),
  ]

  return (
    <footer className="site-footer" id="contact">
      <div className="shell footer-inner">
        <div className="footer-intro">
          <p className="eyebrow">AI Engineer · {profile.company}</p>
          <h2>Let’s connect.</h2>
          <p>{profile.location}</p>
        </div>
        <ul className="footer-links">
          {links.map(({ label, href, detail, Icon }) => (
            <li key={label}>
              <a className="contact-card" href={href} aria-label={`${label}: ${detail}`}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <span><strong>{label}</strong><small>{detail}</small></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
