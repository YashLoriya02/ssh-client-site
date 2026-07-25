"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownToLine,
  Check,
  ChevronRight,
  Download,
  ShieldCheck,
} from "lucide-react";
import {
  appVersion,
  downloads,
  getPrimaryDownload,
  releaseDate,
  type Platform,
} from "@/lib/downloads";
import { PlatformIcon } from "./platform-icon";

function detectPlatform(): Platform | null {
  if (typeof navigator === "undefined") return null;

  const userAgent = navigator.userAgent.toLowerCase();

  if (userAgent.includes("win")) return "windows";
  if (userAgent.includes("mac")) return "macos";
  if (userAgent.includes("linux")) return "linux";

  return null;
}

export function HeroDownloadButton() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  const primary = useMemo(() => getPrimaryDownload(platform), [platform]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={primary.url}
        className="button-shine group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 shadow-[0_12px_35px_rgba(255,255,255,0.14)] transition hover:-translate-y-0.5 hover:bg-blue-50"
      >
        <Download className="size-[18px]" />
        Download for {primary.title}
        <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </a>

      <a
        href="#downloads"
        className="inline-flex min-h-13 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-6 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/[0.08]"
      >
        View all downloads
      </a>
    </div>
  );
}

export function DownloadSection() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    setPlatform(detectPlatform());
  }, []);

  return (
    <section id="downloads" className="relative scroll-mt-0 px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-medium text-blue-200">
            <ArrowDownToLine className="size-3.5" />
            Latest stable release
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            Download your workspace
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-slate-400">
            Version {appVersion}, released {releaseDate}. Select the package that
            matches your operating system and processor.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {downloads.map((download) => {
            const recommended = platform === download.platform && (
              download.platform !== "macos" || download.id === "mac-arm64"
            );

            return (
              <article
                key={download.id}
                className={`group relative rounded-2xl border p-5 transition duration-300 ${
                  recommended
                    ? "border-blue-400/40 bg-blue-400/[0.09] shadow-[0_18px_55px_rgba(49,126,255,0.10)]"
                    : "border-white/10 bg-white/[0.035] hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.055]"
                }`}
              >
                {recommended && (
                  <span className="absolute right-4 top-4 rounded-full border border-blue-300/20 bg-blue-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                    Recommended
                  </span>
                )}

                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-black/20 text-slate-200">
                  <PlatformIcon platform={download.platform} />
                </span>

                <h3 className="mt-6 text-lg font-semibold text-white">
                  {download.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {download.subtitle}
                </p>

                <div className="mt-5 space-y-2 border-t border-white/[0.07] pt-5 text-xs text-slate-400">
                  <div className="flex items-center justify-between gap-4">
                    <span>Package</span>
                    <span className="text-slate-200">{download.format}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span>Architecture</span>
                    <span className="text-right text-slate-200">
                      {download.architecture}
                    </span>
                  </div>
                </div>

                <a
                  href={download.url}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white transition group-hover:border-white/20 group-hover:bg-white/[0.11]"
                >
                  <Download className="size-4" />
                  Download
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center text-xs text-slate-500 sm:flex-row sm:gap-6">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-emerald-400" />
            Signed release packages
          </span>
          <span className="hidden size-1 rounded-full bg-slate-700 sm:block" />
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-emerald-400" />
            Free to download
          </span>
          <span className="hidden size-1 rounded-full bg-slate-700 sm:block" />
          <span>No account required</span>
        </div>
      </div>
    </section>
  );
}
