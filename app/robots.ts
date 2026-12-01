import type { MetadataRoute } from "next"
import { isVercelPreview, siteOrigin } from "@/lib/metadata"

export default function robots(): MetadataRoute.Robots {
  if (isVercelPreview) {
    return { rules: { userAgent: "*", disallow: "/" } }
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteOrigin).href,
  }
}
