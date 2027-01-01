import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Longxi's AI Video Toolkit — PixForge Studios",
  description:
    "Tools from our daily pipeline — PixVerse, Submagic and ElevenLabs, the stack behind Longxi's daily AI videos.",
};

const tools = [
  {
    name: "PixVerse",
    tagline: "AI video generation (character + dance clips)",
    use: "We generate Longxi's character and dance clips with PixVerse — the same face, outfit and style in every daily video.",
    url: "https://motivaiprivatelimited.sjv.io/c/8031035/4230649/49478",
  },
  {
    name: "Submagic",
    tagline: "Captions & hooks that keep viewers watching",
    use: "We add animated captions and hook text with Submagic so viewers stay past the first three seconds.",
    url: "https://submagic.co/?via=haikun-59176b",
  },
  {
    name: "ElevenLabs",
    tagline: "AI voiceover, no recording needed",
    use: "We voice our tutorials and character lines with ElevenLabs instead of recording in a studio.",
    url: "https://try.elevenlabs.io/u1a0lbjy0sd7",
  },
];

export default function ToolsPage() {
  return (
    <div className="flex flex-col min-h-full bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-bold tracking-tight text-lg">
            PixForge <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">Studios</span>
          </Link>
          <nav className="flex items-center gap-7">
            <Link href="/" className="text-sm text-muted hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="text-sm text-foreground">Tools</span>
          </nav>
        </div>
      </header>

      <main className="pixel-grid relative overflow-hidden flex-1">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28 relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-mono text-accent mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse-slow" />
            AI Video Toolkit
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Longxi&apos;s <span className="text-gradient">AI Video Toolkit</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted leading-relaxed">
            Tools from our daily pipeline — affiliate links, same price for you.
          </p>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <article
                key={tool.name}
                className="card-hover rounded-2xl border border-border bg-card p-6 flex flex-col"
              >
                <h2 className="text-2xl font-bold tracking-tight">{tool.name}</h2>
                <p className="mt-2 font-mono text-sm text-accent">{tool.tagline}</p>
                <p className="mt-4 text-muted leading-relaxed flex-1">{tool.use}</p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-medium text-white hover:bg-accent/80 glow transition-colors"
                >
                  Try {tool.name} ↗
                </a>
              </article>
            ))}
          </div>

          <p className="mt-14 text-muted">
            See the toolkit in action — Longxi publishes daily on{" "}
            <a
              href="https://www.tiktok.com/@kunwang24"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent transition-colors"
            >
              TikTok
            </a>{" "}
            and{" "}
            <a
              href="https://www.instagram.com/longxi.pixelstudio/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent transition-colors"
            >
              Instagram
            </a>
            .
          </p>
        </div>
      </main>

      <footer className="border-t border-border/50">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="font-mono text-xs text-muted/70 leading-relaxed">
            Affiliate disclosure: links on this page are affiliate links — we may
            earn a commission at no extra cost to you.
          </p>
          <p className="mt-3 font-mono text-xs text-muted/80">
            © 2026 PixForge Studios.
          </p>
        </div>
      </footer>
    </div>
  );
}
