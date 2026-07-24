import type { Metadata } from "next";
import "./globals.css";

const appName = process.env.NEXT_PUBLIC_APP_NAME || "SSH Workspace";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${appName} — A better SSH desktop workspace`,
    template: `%s | ${appName}`,
  },
  description:
    "A fast, secure desktop workspace for SSH sessions, remote servers, files, and terminals.",
  openGraph: {
    title: `${appName} — A better SSH desktop workspace`,
    description:
      "Connect to remote servers, organize SSH sessions, and work without terminal clutter.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} — A better SSH desktop workspace`,
    description:
      "Connect to remote servers, organize SSH sessions, and work without terminal clutter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
