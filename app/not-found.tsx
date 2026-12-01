import Link from "next/link"
import { PageIntro } from "@/components/content"

export default function NotFound() {
  return (
    <div className="reading-shell page-content">
      <PageIntro title="Page not found" description="The page you requested doesn’t exist at this address." />
      <div className="actions"><Link className="button button-primary" href="/">Back to home</Link></div>
    </div>
  )
}
