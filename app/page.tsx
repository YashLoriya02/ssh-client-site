import {
  ArrowRight,
  Braces,
  Check,
  Cloud,
  Command,
  Fingerprint,
  FolderKanban,
  Keyboard,
  Layers3,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Brand } from "@/components/brand";
import {
  DownloadSection,
  HeroDownloadButton,
} from "@/components/download-section";
import { TerminalPreview } from "@/components/terminal-preview";
import { appName } from "@/lib/downloads";

const features = [
  {
    icon: Layers3,
    title: "Organized workspaces",
    description:
      "Group terminals, servers, files, and project context into focused workspaces.",
  },
  {
    icon: Terminal,
    title: "Fast SSH terminal",
    description:
      "Open reliable remote sessions without rebuilding your setup every time.",
  },
  {
    icon: FolderKanban,
    title: "Remote file access",
    description:
      "Browse and manage server files beside your terminal instead of switching tools.",
  },
  {
    icon: LockKeyhole,
    title: "Local-first credentials",
    description:
      "Keep sensitive connection information on your machine and under your control.",
  },
  {
    icon: RefreshCw,
    title: "Session recovery",
    description:
      "Reconnect quickly and continue working when your network briefly drops.",
  },
  {
    icon: Keyboard,
    title: "Keyboard driven",
    description:
      "Move between sessions, search commands, and launch actions without slowing down.",
  },
];

const securityItems = [
  "Signed desktop installers",
  "Encrypted credential storage",
  "No browser extension required",
  "Automatic update verification",
];

export default function Home() {
  const githubUrl =
    process.env.NEXT_PUBLIC_GITHUB_URL ||
    "https://github.com/your-org/your-repo";
  const docsUrl = process.env.NEXT_PUBLIC_DOCS_URL || "#features";
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@example.com";

  return (
    <main className="overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-200 grid-fade opacity-70" />

      <header className="relative z-20 px-5 sm:px-8">
        <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between border-b border-white/[0.07]">
          <Brand />

          <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
            <a className="transition hover:text-white" href="#features">
              Features
            </a>
            <a className="transition hover:text-white" href="#security">
              Security
            </a>
            <a className="transition hover:text-white" href="#downloads">
              Downloads
            </a>
          </div>

          <a
            href="#downloads"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/6 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
          >
            Download
            <ArrowRight className="size-3.5" />
          </a>
        </nav>
      </header>

      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4.5 px-3 py-1.5 text-xs text-slate-300">
              <Sparkles className="size-3.5 text-blue-300" />
              Your remote workspace, simplified
            </div>

            <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[72px]">
              SSH without the
              <span className="block bg-linear-to-r from-blue-300 via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                terminal clutter.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              {appName} brings connections, terminals, files, and project
              context into one focused desktop application.
            </p>

            <div className="mt-9">
              <HeroDownloadButton />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-emerald-400" />
                Windows
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-emerald-400" />
                macOS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-emerald-400" />
                Linux
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-20 -z-10 rounded-full bg-blue-500/10 blur-3xl" />
            <TerminalPreview />
          </div>
        </div>
      </section>

      <section className="border-y border-white/6 bg-white/[0.018] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-medium text-slate-500 sm:justify-between">
          <span className="inline-flex items-center gap-2">
            <Zap className="size-4 text-blue-300" />
            Fast native desktop app
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="size-4 text-blue-300" />
            Secure by design
          </span>
          <span className="inline-flex items-center gap-2">
            <Cloud className="size-4 text-blue-300" />
            Built for remote infrastructure
          </span>
          <span className="inline-flex items-center gap-2">
            <Command className="size-4 text-blue-300" />
            Keyboard-first workflow
          </span>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              Work without friction
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Everything needed for remote development.
            </h2>
            <p className="mt-5 text-pretty text-base leading-7 text-slate-400">
              Stop rebuilding the same tabs, commands, and connection flow every
              time you need to access a server.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-white/8 bg-white/2.5 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/16 hover:bg-white/4.5"
                >
                  <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-blue-300 transition group-hover:bg-blue-400/10">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-6 text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="security" className="scroll-mt-20 px-5 py-10 sm:px-8">
        <div className="glass mx-auto grid max-w-6xl overflow-hidden rounded-[28px] lg:grid-cols-2">
          <div className="p-7 sm:p-11 lg:p-14">
            <div className="grid size-12 place-items-center rounded-2xl border border-emerald-300/15 bg-emerald-300/10 text-emerald-300">
              <Fingerprint className="size-6" />
            </div>
            <h2 className="mt-7 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              Your infrastructure deserves careful handling.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Desktop access software should minimize unnecessary exposure.
              Build your release process around signed packages, verified
              updates, and secure local credential storage.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {securityItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-300"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-emerald-300/10 text-emerald-300">
                    <Check className="size-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-87.5 border-t border-white/[0.07] bg-black/20 p-7 sm:p-11 lg:border-l lg:border-t-0 lg:p-14">
            <div className="absolute inset-0 opacity-30 grid-fade" />
            <div className="relative flex h-full flex-col justify-center">
              <div className="rounded-2xl border border-white/10 bg-[#090d13]/90 p-5 shadow-2xl">
                <div className="flex items-center gap-3 border-b border-white/[0.07] pb-4">
                  <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/10 text-emerald-300">
                    <ShieldCheck className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Connection secured
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Host identity verified
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3 font-mono text-[11px]">
                  <div className="flex justify-between gap-5">
                    <span className="text-slate-600">Protocol</span>
                    <span className="text-slate-300">SSH-2</span>
                  </div>
                  <div className="flex justify-between gap-5">
                    <span className="text-slate-600">Key exchange</span>
                    <span className="text-slate-300">
                      curve25519-sha256
                    </span>
                  </div>
                  <div className="flex justify-between gap-5">
                    <span className="text-slate-600">Host</span>
                    <span className="text-slate-300">production-server</span>
                  </div>
                  <div className="flex justify-between gap-5">
                    <span className="text-slate-600">Status</span>
                    <span className="text-emerald-400">Authenticated</span>
                  </div>
                </div>
              </div>

              <div className="mx-auto h-8 w-px bg-linear-to-b from-white/20 to-transparent" />
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4.5 px-3 py-1.5 text-[10px] text-slate-500">
                <Braces className="size-3" />
                Secrets stay local
              </div>
            </div>
          </div>
        </div>
      </section>

      <DownloadSection />

      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-blue-300/15 bg-linear-to-br from-blue-500/20 via-indigo-500/10 to-transparent px-7 py-14 text-center sm:px-12 sm:py-20">
          <div className="absolute inset-0 -z-10 grid-fade opacity-40" />
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            Make remote work feel local.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-slate-400">
            Download {appName} and keep your SSH workflow organized in one
            focused desktop application.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#downloads"
              className="button-shine inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Download now
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Brand />

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-500">
            <a href={docsUrl} className="transition hover:text-white">
              Documentation
            </a>
            <a href={githubUrl} className="inline-flex items-center gap-1.5 transition hover:text-white">
              GitHub
            </a>
            <a
              href={`mailto:${supportEmail}`}
              className="transition hover:text-white"
            >
              Support
            </a>
            <span>© {new Date().getFullYear()} {appName}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
