import Link from "next/link"
import { EducationDetails, ExperienceDetails, SkillsGrid } from "@/components/experience"
import { credentials } from "@/lib/content/credentials"
import { achievements } from "@/lib/content/experience"
import { profile, resumeDocument } from "@/lib/content/profile"
import { pageMetadata, sitePages } from "@/lib/metadata"

export const metadata = pageMetadata(sitePages.resume)

export default function ResumePage() {
  return (
    <article className="reading-shell page-content resume">
      <header className="page-intro">
        <p className="eyebrow">Résumé</p>
        <h1>{profile.name}</h1>
        <p className="resume-subtitle">{profile.role} at {profile.company} · {profile.location}</p>
        <p className="lede">{profile.resumeSummary}</p>
        <ul className="resume-links">
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          {profile.links.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
        </ul>
        <div className="actions print-hide">
          <a className="button button-primary" href={resumeDocument.pdf} download={resumeDocument.downloadName}>Download PDF</a>
        </div>
      </header>
      <section className="reading-section">
        <h2>Experience</h2>
        <ExperienceDetails showTodos={false} />
      </section>
      <section className="reading-section">
        <h2>Skills</h2>
        <SkillsGrid />
      </section>
      <section className="reading-section">
        <h2>Education</h2>
        <EducationDetails showTodos={false} />
      </section>
      <section className="reading-section">
        <h2>Certifications</h2>
        <ul className="page-link-list">
          {credentials.map(({ slug, title, issuer, category }) => (
            <li key={slug} className={category === "Job simulation" ? "credential-secondary-item" : undefined}>
              <Link href={`/certifications/${slug}`}>{title}</Link> · {issuer}
            </li>
          ))}
        </ul>
      </section>
      <section className="reading-section">
        <h2>Achievements</h2>
        <ul className="page-link-list">
          {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
        </ul>
      </section>
    </article>
  )
}
