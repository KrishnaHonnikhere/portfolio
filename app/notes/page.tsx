import { PageIntro, WritingList } from "@/components/content"
import { notes, research } from "@/lib/content/writing"
import { pageMetadata, sitePages } from "@/lib/metadata"

export const metadata = pageMetadata(sitePages.notes)

export default function NotesPage() {
  return (
    <div className="reading-shell page-content">
      <PageIntro title="Writing" description={sitePages.notes.description} />
      <section className="reading-section">
        <h2>Articles</h2>
        <WritingList entries={notes} />
      </section>
      <section className="reading-section">
        <h2>Research</h2>
        <WritingList entries={[research]} />
      </section>
    </div>
  )
}
