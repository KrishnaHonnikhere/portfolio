import { profile } from "@/lib/content/profile"

export function ContactFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell footer-inner">
        <h2>Contact</h2>
        <ul className="footer-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          {profile.links.map(({ label, href }) => (
            <li key={label}><a href={href}>{label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
