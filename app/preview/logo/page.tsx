import Image from "next/image"

const logos = [
  { src: "/wilmo-logo.png", label: "Logo" },
  { src: "/wilmo_logo_wordmark.png", label: "Wordmark" },
  { src: "/wilmo_logo_wordmark_v2.png", label: "Wordmark v2" },
  { src: "/wilmo_logo_wordmark_v3.png", label: "Wordmark v3" },
  { src: "/wilmo_logo_wordmark_white_bg.png", label: "Wordmark (White BG)" },
  { src: "/wilmo_logo_wordmark_lightning.png", label: "Wordmark Lightning" },
  { src: "/wilmo_logo_wordmark_lightning_v2.png", label: "Wordmark Lightning v2" },
  { src: "/wilmo_logo_wordmark_lightning_v3.png", label: "Wordmark Lightning v3" },
  { src: "/willmo_full_v1.png", label: "Full v1" },
  { src: "/willmo_full_v2.png", label: "Full v2" },
]

export default function LogoPreviewPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center">
            <Image
              src="/wilmo_logo_wordmark_v2.png"
              alt="Wilmo"
              width={120}
              height={32}
              className="h-7 w-auto"
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8">
          {logos.map((logo) => (
            <div key={logo.src} className="border border-border rounded-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-secondary">
                <p className="text-sm font-medium text-foreground">{logo.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{logo.src}</p>
              </div>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="flex items-center justify-center p-12 bg-white">
                  <Image
                    src={logo.src}
                    alt={logo.label}
                    width={240}
                    height={80}
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <div className="flex items-center justify-center p-12 bg-[#1a1a2e] border-t md:border-t-0 md:border-l border-border">
                  <Image
                    src={logo.src}
                    alt={logo.label}
                    width={240}
                    height={80}
                    className="h-16 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
