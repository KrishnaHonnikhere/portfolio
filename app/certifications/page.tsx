import Link from "next/link"
import { PageIntro } from "@/components/content"
import { credentials } from "@/lib/content/credentials"
import { pages } from "@/lib/content/profile"

export const metadata = pages.certifications

export default function CertificationsPage() {
  const featured = credentials.filter(({ category }) => category === "Specialization" || category === "Professional certification")
  const training = credentials.filter(({ category }) => category === "Training")
  const simulations = credentials.filter(({ category }) => category === "Job simulation")

  return (
    <div className="shell page-content">
      <PageIntro title="Certifications" description="Credentials in retrieval-augmented generation and cloud GenAI, plus related training." />
      <section className="reading-section">
        <h2>Featured credentials</h2>
        <div className="credential-grid">
          {featured.map(({ slug, title, issuer, description }) => (
            <article className="credential-card" key={slug}>
              <p className="eyebrow">{issuer}</p>
              <h3><Link href={`/certifications/${slug}`}>{title}</Link></h3>
              <p className="muted">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="reading-section">
        <h2>Training</h2>
        <ul className="credential-list">
          {training.map(({ slug, title, issuer }) => (
            <li key={slug}><Link href={`/certifications/${slug}`}>{title}</Link><span>{issuer}</span></li>
          ))}
        </ul>
      </section>
      <section className="reading-section">
        <h2>Job simulations</h2>
        <ul className="credential-list">
          {simulations.map(({ slug, title, issuer }) => (
            <li key={slug}><Link href={`/certifications/${slug}`}>{title}</Link><span>{issuer}</span></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
