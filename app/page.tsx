import Image from "next/image"
import Link from "next/link"
import { WritingList } from "@/components/content"
import { SkillsGrid } from "@/components/experience"
import { ProjectCard } from "@/components/project-card"
import { credentials } from "@/lib/content/credentials"
import { education, experience } from "@/lib/content/experience"
import { aboutBio, homeWorkDescription, profile } from "@/lib/content/profile"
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
            <h1>{profile.name}</h1>
            <p className="hero-headline">{profile.headline}</p>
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

      <section className="shell home-section home-about" id="about">
        <header className="section-intro"><p className="eyebrow">About</p></header>
        <div className="prose">
          {aboutBio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className="education-inline">{education.degree} · {education.institution} · CGPA {education.cgpa} · {education.graduation.text}</p>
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

      <section className="home-section section-band" id="building">
        <div className="shell">
          <header className="section-intro">
            <p className="eyebrow">Production work</p>
            <h2>What I’m building</h2>
            <p>AI and applied ML systems at TatvaOps.</p>
          </header>
          <div className="tatva-work">
            <div className="tatva-work-brand">
              <span className="tatva-mark-frame"><Image src="/brand/tatvaops-mark.png" alt="" width={192} height={192} sizes="4.25rem" /></span>
              <Image className="tatva-wordmark" src="/brand/tatvaops-wordmark.png" alt="TatvaOps" width={960} height={314} sizes="176px" />
            </div>
            <ul className="tatva-project-grid">
              {experience.production.map(({ name, contribution, href }) => (
                <li className="tatva-project-card" key={name}>
                  <h3>{href ? <a href={href} target="_blank" rel="noreferrer">{name}</a> : name}</h3>
                  <p>{contribution}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell home-section" id="skills">
        <header className="section-intro"><h2>Skills</h2></header>
        <SkillsGrid />
      </section>

      <section className="home-section section-band" id="certifications">
        <div className="shell">
          <header className="section-intro section-intro-inline">
            <div><h2>Certifications</h2><p>Professional credentials, training, and job simulations.</p></div>
            <Link prefetch={false} className="text-link" href="/certifications">All credentials</Link>
          </header>
          <div className="credential-grid">
            {credentials.filter(({ category }) => category === "Specialization" || category === "Professional certification").map(({ slug, title, issuer, description }) => (
              <article className="credential-card" key={slug}>
                <p className="eyebrow">{issuer}</p>
                <h3><Link href={`/certifications/${slug}`}>{title}</Link></h3>
                <p className="muted">{description}</p>
              </article>
            ))}
          </div>
          <ul className="credential-list credential-secondary">
            {credentials.filter(({ category }) => category === "Training" || category === "Job simulation").map(({ slug, title, issuer }) => (
              <li key={slug}><Link href={`/certifications/${slug}`}>{title}</Link><span>{issuer}</span></li>
            ))}
          </ul>
        </div>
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
