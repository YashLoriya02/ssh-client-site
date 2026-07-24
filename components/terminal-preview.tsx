import { ChevronDown, Circle, LockKeyhole, Plus, Server } from "lucide-react";

const files = [
  "docker-compose.yml",
  "nginx.conf",
  ".env.production",
  "deploy.sh",
];

export function TerminalPreview() {
  return (
    <div className="terminal-glow relative mx-auto w-full max-w-[650px] overflow-hidden rounded-[22px] border border-white/10 bg-[#0a0e15]">
      <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-4">
        <div className="flex items-center gap-1.5">
          <Circle className="size-2.5 fill-red-400 text-red-400" />
          <Circle className="size-2.5 fill-amber-300 text-amber-300" />
          <Circle className="size-2.5 fill-emerald-400 text-emerald-400" />
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <LockKeyhole className="size-3" />
          production-server
        </div>
        <div className="w-11" />
      </div>

      <div className="grid min-h-[390px] grid-cols-[150px_1fr] sm:grid-cols-[190px_1fr]">
        <aside className="border-r border-white/[0.07] bg-white/[0.015] p-3">
          <p className="px-2 pb-3 text-[9px] font-semibold uppercase tracking-[0.17em] text-slate-600">
            Connections
          </p>

          <div className="rounded-lg border border-blue-400/20 bg-blue-400/10 p-2.5">
            <div className="flex items-center gap-2 text-[11px] font-medium text-blue-100">
              <Server className="size-3.5 text-blue-300" />
              Production
            </div>
            <p className="mt-1 pl-[22px] text-[9px] text-slate-500">
              ubuntu@10.0.1.24
            </p>
          </div>

          <div className="mt-1 flex items-center gap-2 rounded-lg p-2.5 text-[11px] text-slate-500">
            <Server className="size-3.5" />
            Staging
          </div>
          <div className="flex items-center gap-2 rounded-lg p-2.5 text-[11px] text-slate-500">
            <Server className="size-3.5" />
            Development
          </div>

          <button className="mt-3 flex w-full items-center gap-2 rounded-lg border border-dashed border-white/10 p-2.5 text-[10px] text-slate-600">
            <Plus className="size-3" />
            New connection
          </button>
        </aside>

        <div className="min-w-0">
          <div className="flex h-10 items-center border-b border-white/[0.07] px-3">
            <div className="flex h-full items-center gap-2 border-b border-blue-400 px-2 text-[10px] text-slate-300">
              Terminal
              <ChevronDown className="size-3 text-slate-600" />
            </div>
            <div className="ml-2 px-2 text-[10px] text-slate-600">Files</div>
          </div>

          <div className="p-4 font-mono text-[10px] leading-5 sm:text-[11px]">
            <p>
              <span className="text-emerald-400">ubuntu@production</span>
              <span className="text-slate-500">:</span>
              <span className="text-blue-300">~/app</span>
              <span className="text-slate-500">$</span>
              <span className="ml-2 text-slate-300">git pull origin main</span>
            </p>
            <p className="text-slate-500">Already up to date.</p>
            <p className="mt-2">
              <span className="text-emerald-400">ubuntu@production</span>
              <span className="text-slate-500">:</span>
              <span className="text-blue-300">~/app</span>
              <span className="text-slate-500">$</span>
              <span className="ml-2 text-slate-300">
                docker compose up -d
              </span>
            </p>
            <p className="text-slate-500">[+] Running 4/4</p>
            <p className="text-slate-500">
              <span className="text-emerald-400">✔</span> Container app-web
              started
            </p>
            <p className="text-slate-500">
              <span className="text-emerald-400">✔</span> Container app-api
              started
            </p>
            <p className="text-slate-500">
              <span className="text-emerald-400">✔</span> Container app-worker
              started
            </p>
            <p className="text-slate-500">
              <span className="text-emerald-400">✔</span> Container app-nginx
              started
            </p>

            <div className="mt-5 border-t border-white/[0.06] pt-4">
              <p className="mb-2 text-[9px] uppercase tracking-[0.15em] text-slate-700">
                Project files
              </p>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {files.map((file) => (
                  <span
                    key={file}
                    className="rounded border border-white/[0.06] bg-white/[0.025] px-2 py-1.5 text-slate-500"
                  >
                    {file}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5">
              <span className="text-emerald-400">ubuntu@production</span>
              <span className="text-slate-500">:</span>
              <span className="text-blue-300">~/app</span>
              <span className="text-slate-500">$</span>
              <span className="ml-2 inline-block h-3 w-1.5 animate-pulse bg-slate-300 align-middle" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
