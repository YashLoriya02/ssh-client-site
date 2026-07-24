export type Platform = "windows" | "macos" | "linux";

export type DownloadOption = {
  id: string;
  platform: Platform;
  title: string;
  subtitle: string;
  format: string;
  architecture: string;
  url: string;
};

const fallback = "#downloads";

export const appName =
  process.env.NEXT_PUBLIC_APP_NAME || "SSH Workspace";

export const appVersion =
  process.env.NEXT_PUBLIC_APP_VERSION || "1.0.0";

export const releaseDate =
  process.env.NEXT_PUBLIC_RELEASE_DATE || "July 2026";

export const downloads: DownloadOption[] = [
  {
    id: "windows-x64",
    platform: "windows",
    title: "Windows",
    subtitle: "Windows 10 and later",
    format: ".exe installer",
    architecture: "64-bit",
    url: process.env.NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL || fallback,
  },
  {
    id: "mac-arm64",
    platform: "macos",
    title: "macOS",
    subtitle: "Apple Silicon",
    format: ".dmg installer",
    architecture: "M1, M2, M3, M4 and later",
    url: process.env.NEXT_PUBLIC_MAC_ARM_DOWNLOAD_URL || fallback,
  },
  // {
  //   id: "mac-x64",
  //   platform: "macos",
  //   title: "macOS",
  //   subtitle: "Intel",
  //   format: ".dmg installer",
  //   architecture: "Intel 64-bit",
  //   url: process.env.NEXT_PUBLIC_MAC_INTEL_DOWNLOAD_URL || fallback,
  // },
  // {
  //   id: "linux-appimage",
  //   platform: "linux",
  //   title: "Linux",
  //   subtitle: "Universal package",
  //   format: ".AppImage",
  //   architecture: "x86_64",
  //   url:
  //     process.env.NEXT_PUBLIC_LINUX_APPIMAGE_DOWNLOAD_URL || fallback,
  // },
  // {
  //   id: "linux-deb",
  //   platform: "linux",
  //   title: "Linux",
  //   subtitle: "Debian / Ubuntu",
  //   format: ".deb package",
  //   architecture: "amd64",
  //   url: process.env.NEXT_PUBLIC_LINUX_DEB_DOWNLOAD_URL || fallback,
  // },
];

export function getPrimaryDownload(platform: Platform | null) {
  if (!platform) return downloads[0];

  if (platform === "macos") {
    // Apple Silicon is the most common default now.
    // Both macOS variants remain available in the downloads section.
    return downloads.find((download) => download.id === "mac-arm64")!;
  }

  return downloads.find((download) => download.platform === platform)!;
}
