import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageIntro } from "@/components/content"
import { credentials, getCredential } from "@/lib/content/credentials"
import { credentialPage, pageMetadata } from "@/lib/metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return credentials.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const credential = getCredential((await params).slug)
  if (!credential) notFound()
  return pageMetadata(credentialPage(credential))
}

export default async function CertificationPage({ params }: Props) {
  const credential = getCredential((await params).slug)
  if (!credential) notFound()

  return (
    <div className="reading-shell page-content">
      <Link className="text-link back-link" href="/certifications">All certifications</Link>
      <PageIntro title={credential.title} description={credential.description} eyebrow={credential.issuer} />
      <p className="muted">{credential.category}</p>
      <div className="actions">
        <a className="button button-secondary" href={credential.image.src} download>Download certificate</a>
      </div>
      <figure className="credential-image">
        <Image
          {...credential.image}
          alt={`${credential.title} certificate issued to Krishna H`}
          sizes="(min-width: 53rem) 758px, calc(94vw - 3rem)"
          loading="eager"
          fetchPriority="high"
        />
      </figure>
    </div>
  )
}
