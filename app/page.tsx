import Image from "next/image"
import Link from "next/link"
import { WritingList } from "@/components/content"
import { ExperienceDetails, SkillsGrid } from "@/components/experience"
import { ProjectCard } from "@/components/project-card"
import { homeWorkDescription, profile } from "@/lib/content/profile"
import { projects } from "@/lib/content/projects"
import { notes, research } from "@/lib/content/writing"

export default function HomePage() {
  const publishedWriting = [...notes.filter((note) => note.link), research]

  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <div>
            <p className="eyebrow hero-role">{profile.role} at {profile.company}</p>
            <h1>{profile.headline}</h1>
            <p className="hero-lede">{profile.summary}</p>
            <div className="actions">
              <a className="button button-primary" href="#work">Explore projects</a>
              <Link prefetch={false} className="button button-secondary" href="/resume">View résumé</Link>
            </div>
          </div>
          <figure className="hero-portrait">
            <Image
              {...profile.portrait}
              alt={`Portrait of ${profile.name}`}
              sizes="(min-width: 64rem) 310px, (min-width: 48rem) 240px, 48px"
              loading="eager"
            />
            <figcaption>
              <strong>{profile.name}</strong>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="shell home-section" id="work">
        <header className="section-intro">
          <h2>Selected work</h2>
          <p>{homeWorkDescription}</p>
        </header>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="home-section section-band" id="experience">
        <div className="shell">
          <header className="section-intro"><h2>Experience</h2></header>
          <ExperienceDetails />
        </div>
      </section>

      <section className="shell home-section" id="skills">
        <header className="section-intro"><h2>Skills</h2></header>
        <SkillsGrid />
      </section>

      <section className="home-section section-band" id="writing">
        <div className="shell">
          <header className="section-intro section-intro-inline">
            <h2>Writing</h2>
            <Link prefetch={false} className="text-link" href="/notes">All writing</Link>
          </header>
          <WritingList entries={publishedWriting} />
        </div>
      </section>
    </>
  )
}
