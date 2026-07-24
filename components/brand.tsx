import { TerminalSquare } from "lucide-react";
import { appName } from "@/lib/downloads";

export function Brand() {
  return (
    <a href="#" className="inline-flex items-center gap-3" aria-label={appName}>
      <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.07] shadow-inner shadow-white/5">
        <TerminalSquare className="size-5 text-blue-300" strokeWidth={1.8} />
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.01em] text-white">
        {appName}
      </span>
    </a>
  );
}
