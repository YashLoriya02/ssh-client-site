import { Laptop, Monitor, Terminal } from "lucide-react";
import type { Platform } from "@/lib/downloads";

export function PlatformIcon({
  platform,
  className = "size-5",
}: {
  platform: Platform;
  className?: string;
}) {
  if (platform === "windows") {
    return <Monitor className={className} />;
  }

  if (platform === "macos") {
    return <Laptop className={className} />;
  }

  return <Terminal className={className} />;
}
