import { PageIntro, WritingList } from "@/components/content"
import { pages } from "@/lib/content/profile"
import { notes, research } from "@/lib/content/writing"

export const metadata = pages.notes

export default function NotesPage() {
  return (
    <div className="reading-shell page-content">
      <PageIntro title="Writing" description="Technical notes on retrieval, agents, and applied machine learning." />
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
