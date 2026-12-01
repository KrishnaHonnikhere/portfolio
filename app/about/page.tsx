import Link from "next/link"
import { PageIntro } from "@/components/content"
import { EducationDetails } from "@/components/experience"
import { aboutBio, profile } from "@/lib/content/profile"
import { pageMetadata, sitePages } from "@/lib/metadata"

export const metadata = pageMetadata(sitePages.about)

export default function AboutPage() {
  return (
    <div className="reading-shell page-content">
      <PageIntro title={`About ${profile.name}`} eyebrow={`${profile.role} at ${profile.company}`} />
      <div className="prose">{aboutBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      <section className="reading-section">
        <h2>Education</h2>
        <EducationDetails />
      </section>
      <section className="reading-section">
        <h2>More about my work</h2>
        <ul className="page-link-list">
          <li><Link href="/#experience">Tatvaops experience</Link></li>
          <li><Link href="/resume">Résumé</Link></li>
          <li><Link href="/certifications">Certifications</Link></li>
          <li><Link href="/research">Research paper</Link></li>
        </ul>
      </section>
    </div>
  )
}
