import Image from "next/image"
import Link from "next/link"
import type { ProjectSummary } from "@/lib/content/types"
import { Tags } from "./content"

export function ProjectCard({ project }: { project: ProjectSummary }) {
  return (
    <article className="project-card">
      <Link prefetch={false} className="project-link" href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
        <div className="project-image">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 74rem) 532px, (min-width: 48rem) 47vw, calc(100vw - 3rem)"
          />
        </div>
        <div className="project-body">
          <p className="eyebrow">{project.specialty}</p>
          <h3>{project.title}</h3>
          <p className="muted">{project.description}</p>
          <Tags items={project.stack} />
          <span className="project-action">Read case study</span>
        </div>
      </Link>
      <ul className="project-resources">
        {project.links.map(({ label, href }) => (
          <li key={href}>
            <a className="text-link" href={href} aria-label={`${label} for ${project.title}`}>{label}</a>
          </li>
        ))}
      </ul>
    </article>
  )
}
