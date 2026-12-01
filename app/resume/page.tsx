import Link from "next/link"
import { EducationDetails, ExperienceDetails, SkillsGrid } from "@/components/experience"
import { credentials } from "@/lib/content/credentials"
import { profile, resumeDocument } from "@/lib/content/profile"
import { projects } from "@/lib/content/projects"
import { pageMetadata, sitePages } from "@/lib/metadata"

export const metadata = pageMetadata(sitePages.resume)

export default function ResumePage() {
  const featuredCredentials = credentials.filter(({ category }) => category === "Specialization" || category === "Professional certification")

  return (
    <article className="reading-shell page-content resume">
      <header className="page-intro">
        <p className="eyebrow">Résumé</p>
        <h1>{profile.name}</h1>
        <p className="resume-subtitle">{profile.role} at {profile.company} · {profile.location}</p>
        <p className="lede">{profile.summary}</p>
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
        <h2>Selected projects</h2>
        <ul className="resume-projects">
          {projects.map(({ title, description, slug }) => (
            <li key={slug}><Link href={`/projects/${slug}`}>{title}</Link> · {description}</li>
          ))}
        </ul>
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
          {featuredCredentials.map(({ slug, title, issuer }) => (
            <li key={slug}><Link href={`/certifications/${slug}`}>{title}</Link> · {issuer}</li>
          ))}
        </ul>
      </section>
    </article>
  )
}
