import { ImageResponse } from "next/og"
import type { NextRequest } from "next/server"

export const runtime = "edge"

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const title = searchParams.get("title") || "Wilmo"
  const description =
    searchParams.get("description") ||
    "AI-powered customer support for e-commerce"
  const type = searchParams.get("type") || "default"

  // Load brand fonts with fallback
  let playfairData: ArrayBuffer | null = null
  let interData: ArrayBuffer | null = null
  let interBoldData: ArrayBuffer | null = null

  try {
    ;[playfairData, interData, interBoldData] = await Promise.all([
      fetch(
        "https://fonts.gstatic.com/s/playfairdisplay/v40/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKd3vUDQ.ttf"
      ).then((res) => (res.ok ? res.arrayBuffer() : null)),
      fetch(
        "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfMZg.ttf"
      ).then((res) => (res.ok ? res.arrayBuffer() : null)),
      fetch(
        "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYMZg.ttf"
      ).then((res) => (res.ok ? res.arrayBuffer() : null)),
    ])
  } catch {
    // Fonts will be null, we'll use system fallbacks
  }

  const fonts = []
  if (playfairData) {
    fonts.push({
      name: "Playfair Display",
      data: playfairData,
      weight: 500 as const,
      style: "normal" as const,
    })
  }
  if (interData) {
    fonts.push({
      name: "Inter",
      data: interData,
      weight: 400 as const,
      style: "normal" as const,
    })
  }
  if (interBoldData) {
    fonts.push({
      name: "Inter",
      data: interBoldData,
      weight: 700 as const,
      style: "normal" as const,
    })
  }

  const serifFont = playfairData
    ? "Playfair Display"
    : "Georgia, Times New Roman, serif"
  const sansFont = interData ? "Inter" : "system-ui, -apple-system, sans-serif"

  // Brand colors matching the site's light theme
  const bg = "#fafaf8" // --background
  const fg = "#0f1629" // --foreground
  const primary = "#0d7d6c" // --primary
  const muted = "#6b7280" // --muted-foreground
  const border = "#e5e5e0" // --border

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: bg,
        }}
      >
        {/* Teal accent line at top */}
        <div
          style={{
            width: "100%",
            height: "6px",
            background: primary,
            display: "flex",
          }}
        />

        {/* Main content area */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "52px 80px 48px",
          }}
        >
          {/* Logo/Brand */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            {/* Wilmo W mark */}
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "4px",
                background: "#e6f5f2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <span
                style={{
                  fontSize: "32px",
                  fontFamily: serifFont,
                  fontWeight: 500,
                  color: primary,
                  lineHeight: 1,
                  marginTop: "-2px",
                }}
              >
                W
              </span>
              {/* Lightning bolt accent */}
              <svg
                width="8"
                height="10"
                viewBox="0 0 10 12"
                fill="none"
                style={{
                  position: "absolute",
                  bottom: "6px",
                  right: "5px",
                }}
              >
                <path
                  d="M6 0L0 7h4l-1 5 6-7H5l1-5z"
                  fill={primary}
                />
              </svg>
            </div>
            <span
              style={{
                fontSize: "26px",
                fontFamily: serifFont,
                fontWeight: 500,
                color: fg,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Wilmo</span>
              <span style={{ color: muted }}>.ai</span>
            </span>
          </div>

          {/* Main Content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              maxWidth: "900px",
            }}
          >
            <h1
              style={{
                fontSize: title.length > 40 ? "50px" : "60px",
                fontFamily: serifFont,
                fontWeight: 500,
                color: fg,
                lineHeight: 1.1,
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </h1>
            {description && (
              <p
                style={{
                  fontSize: "24px",
                  fontFamily: sansFont,
                  fontWeight: 400,
                  color: muted,
                  lineHeight: 1.5,
                  margin: 0,
                  maxWidth: "750px",
                }}
              >
                {description.length > 120
                  ? description.slice(0, 120) + "..."
                  : description}
              </p>
            )}
          </div>

          {/* Footer with border */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              borderTop: `1px solid ${border}`,
              paddingTop: "20px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                fontFamily: sansFont,
                fontWeight: 400,
                color: muted,
              }}
            >
              wilmo.ai
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: primary,
                }}
              />
              <span
                style={{
                  fontSize: "16px",
                  fontFamily: sansFont,
                  fontWeight: 500,
                  color: primary,
                }}
              >
                AI Customer Support
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      ...(fonts.length > 0 ? { fonts } : {}),
    }
  )
}
