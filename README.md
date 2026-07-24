# SSH Workspace Download Site

A polished Next.js + Tailwind CSS landing and download website for a Tauri desktop application.

## Start locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure your release links

Edit `.env.local`:

```env
NEXT_PUBLIC_APP_NAME="Your App Name"
NEXT_PUBLIC_APP_VERSION="1.0.0"
NEXT_PUBLIC_RELEASE_DATE="July 2026"

NEXT_PUBLIC_WINDOWS_DOWNLOAD_URL="https://..."
NEXT_PUBLIC_MAC_ARM_DOWNLOAD_URL="https://..."
NEXT_PUBLIC_MAC_INTEL_DOWNLOAD_URL="https://..."
NEXT_PUBLIC_LINUX_APPIMAGE_DOWNLOAD_URL="https://..."
NEXT_PUBLIC_LINUX_DEB_DOWNLOAD_URL="https://..."
```

The page detects Windows, macOS, or Linux and highlights the most relevant package.

## Recommended release hosting

Use one of:

- GitHub Releases
- Cloudflare R2
- Amazon S3 with CloudFront
- Your own release CDN

For GitHub Releases, keep the asset filenames stable and use:

```text
https://github.com/ORG/REPO/releases/latest/download/FILENAME.exe
```

## Before production

1. Replace `https://example.com` in `app/layout.tsx`.
2. Replace all URLs in `.env.local`.
3. Add your logo and product screenshots.
4. Sign Windows packages.
5. Sign and notarize macOS packages.
6. Configure Tauri's signed updater.
7. Add privacy, terms, support, and release-notes pages.
8. Deploy to Vercel or your preferred host.
