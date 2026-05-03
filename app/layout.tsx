import type { Metadata } from "next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  metadataBase: new URL("https://studio-website.vercel.app"),
  title: {
    default: "[STUDIO NAME] | Creative Studio & Filmmaker",
    template: "%s | [STUDIO NAME]",
  },
  description: "Professional creative services in filmmaking, acting, directing, and production. Crafting compelling stories that connect and inspire.",
  keywords: ["filmmaker", "creative studio", "director", "actor", "producer", "video production", "film production"],
  authors: [{ name: "[PERSON NAME]" }],
  creator: "[PERSON NAME]",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://studio-website.vercel.app",
    siteName: "[STUDIO NAME]",
    title: "[STUDIO NAME] | Creative Studio & Filmmaker",
    description: "Professional creative services in filmmaking, acting, directing, and production. Crafting compelling stories that connect and inspire.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "[STUDIO NAME] - Creative Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "[STUDIO NAME] | Creative Studio & Filmmaker",
    description: "Professional creative services in filmmaking, acting, directing, and production.",
    images: ["/og-image.jpg"],
    creator: "@username",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
