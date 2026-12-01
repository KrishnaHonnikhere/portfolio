import { ImageResponse } from "next/og"
import { profile } from "@/lib/content/profile"
import { publicPages, socialSize } from "@/lib/metadata"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return publicPages.map(({ key }) => ({ key }))
}

export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params
  const page = publicPages.find((candidate) => candidate.key === key)
  if (!page) return new Response("Page not found", { status: 404 })

  const title = key === "home" ? profile.headline : page.title

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: "#eef2ea", color: "#17251c", padding: "68px 76px", borderTop: "14px solid #205741",
      }}>
        <div style={{ display: "flex", fontSize: 27, color: "#205741", fontWeight: 700 }}>{profile.name} · {profile.role}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: title.length > 55 ? 58 : 73, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-2px" }}>
            {title}
          </div>
          <div style={{ width: 930, fontSize: 29, lineHeight: 1.35, color: "#4f6055" }}>{page.description}</div>
        </div>
        <div style={{ display: "flex", width: 82, height: 5, background: "#205741" }} />
      </div>
    ),
    socialSize,
  )
}
