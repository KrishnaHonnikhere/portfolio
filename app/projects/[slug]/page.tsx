import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArchitectureDiagram } from "@/components/architecture-diagram"
import { ContentTodo, Evidence, PageIntro, Tags } from "@/components/content"
import { getProject } from "@/lib/content/case-studies"
import { projects } from "@/lib/content/projects"
import { projectPage, pageMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ slug: string }> }

const sections = [
  { id: "problem", label: "Problem" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions and tradeoffs" },
  { id: "evaluation", label: "Evaluation" },
  { id: "results", label: "Results and limitations" },
  { id: "next", label: "What I’d do next" },
  { id: "links", label: "Links" },
] as const

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return pageMetadata(projectPage(project))
}

export default async function ProjectCaseStudy({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  const { study } = project

  return (
    <article className="reading-shell page-content case-study">
      <Link className="text-link back-link" href="/#work">All projects</Link>
      <PageIntro title={project.title} description={project.description} eyebrow={project.specialty} />
      <div className="case-study-tags"><Tags items={project.stack} /></div>
      <nav className="case-nav" aria-label="Case study contents">
        <ul>
          {sections.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
        </ul>
      </nav>

      <section id="problem" className="reading-section prose">
        <h2>Problem</h2>
        {study.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>

      <section id="architecture" className="reading-section">
        <h2>Architecture</h2>
        <p className="prose">{study.architecture.description}</p>
        <ArchitectureDiagram flows={study.architecture.flows} />
        {study.architecture.todo && <p className="todo-line"><ContentTodo>{study.architecture.todo}</ContentTodo></p>}
      </section>

      <section id="decisions" className="reading-section">
        <h2>Decisions and tradeoffs</h2>
        <dl className="case-list">
          {study.decisions.map(({ label, ...note }) => (
            <div key={label}><dt>{label}</dt><dd><Evidence note={note} /></dd></div>
          ))}
        </dl>
      </section>

      <section id="evaluation" className="reading-section">
        <h2>Evaluation</h2>
        <dl className="case-list">
          <div><dt>Dataset</dt><dd><Evidence note={study.evaluation.dataset} /></dd></div>
          <div><dt>Metrics</dt><dd><Evidence note={study.evaluation.metrics} /></dd></div>
          <div><dt>Method</dt><dd><Evidence note={study.evaluation.method} /></dd></div>
          <div><dt>Results</dt><dd><Evidence note={study.evaluation.results} /></dd></div>
        </dl>
        {study.evaluation.evidence && (
          <ul className="case-evidence">
            {study.evaluation.evidence.map(({ href, label }) => (
              <li key={href}><a className="text-link" href={href}>{label}</a></li>
            ))}
          </ul>
        )}
      </section>

      <section id="results" className="reading-section">
        <h2>Results and limitations</h2>
        <dl className="case-list">
          <div><dt>Outcome</dt><dd><Evidence note={study.outcome} /></dd></div>
          <div><dt>Limitations</dt><dd><Evidence note={study.limitations} /></dd></div>
        </dl>
      </section>

      <section id="next" className="reading-section">
        <h2>What I’d do next</h2>
        <ul className="case-next">
          {study.next.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section id="links" className="reading-section">
        <h2>Links</h2>
        <ul className="case-evidence">
          {[...project.links, ...study.links].map(({ href, label }) => (
            <li key={href}>
              {href.startsWith("/") ? <Link className="text-link" href={href}>{label}</Link> : <a className="text-link" href={href}>{label}</a>}
            </li>
          ))}
        </ul>
        {study.linksTodo && <p className="todo-line"><ContentTodo>{study.linksTodo}</ContentTodo></p>}
      </section>
    </article>
  )
}
