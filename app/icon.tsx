import { ImageResponse } from "next/og"

export const size = { width: 64, height: 64 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
        background: "#194a37", color: "#ffffff", fontWeight: 700, fontSize: 39, borderRadius: 13,
      }}>K</div>
    ),
    size,
  )
}
