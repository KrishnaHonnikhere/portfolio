import type { Metadata } from "next"
import { credentials } from "./content/credentials"
import { pages, profile } from "./content/profile"
import { projects } from "./content/projects"
import type { Credential, PageContent, ProjectSummary } from "./content/types"

interface PublicPage extends PageContent {
  key: string
  path: string
}

export const sitePages = {
  home: { ...pages.home, key: "home", path: "/" },
  about: { ...pages.about, key: "about", path: "/about" },
  resume: { ...pages.resume, key: "resume", path: "/resume" },
  notes: { ...pages.notes, key: "notes", path: "/notes" },
  research: { ...pages.research, key: "research", path: "/research" },
  certifications: { ...pages.certifications, key: "certifications", path: "/certifications" },
} satisfies Record<keyof typeof pages, PublicPage>

export function projectPage(project: ProjectSummary): PublicPage {
  return {
    key: `project-${project.slug}`,
    path: `/projects/${project.slug}`,
    title: project.title,
    description: project.description,
  }
}

export function credentialPage(credential: Credential): PublicPage {
  return {
    key: `credential-${credential.slug}`,
    path: `/certifications/${credential.slug}`,
    title: credential.title,
    description: credential.description,
  }
}

export const publicPages: readonly PublicPage[] = [
  ...Object.values(sitePages),
  ...projects.map(projectPage),
  ...credentials.map(credentialPage),
]

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const siteOrigin = new URL(process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3001")).origin
export const isVercelPreview = process.env.VERCEL_ENV === "preview"
export const socialSize = { width: 1200, height: 630 }

export function pageMetadata(page: PublicPage): Metadata {
  const title = page.key === "home" ? `${profile.name} | ${page.title}` : `${page.title} | ${profile.name}`
  const image = {
    url: `/og/${page.key}`,
    ...socialSize,
    alt: page.key === "home" ? title : page.title,
  }

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      title,
      description: page.description,
      url: page.path,
      siteName: profile.name,
      locale: "en",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: page.description, images: [image] },
  }
}
