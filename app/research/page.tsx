import Link from "next/link"
import { PageIntro } from "@/components/content"
import { research, researchDocument } from "@/lib/content/writing"
import { pageMetadata, sitePages } from "@/lib/metadata"

export const metadata = pageMetadata(sitePages.research)

export default function ResearchPage() {
  return (
    <div className="reading-shell page-content">
      <Link className="text-link back-link" href="/notes">All writing</Link>
      <PageIntro title={research.title} description={research.description} eyebrow={research.publication} />
      <div className="actions">
        <a className="button button-primary" href={researchDocument.pdf}>Open paper (PDF)</a>
        <a className="button button-secondary" href={researchDocument.pdf} download>Download paper</a>
      </div>
      <section className="reading-section prose">
        <h2>Research summary</h2>
        {researchDocument.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </div>
  )
}
