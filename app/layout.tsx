import type React from "react"
import "./globals.css"
import type { Metadata } from "next"

// <CHANGE> Update metadata for CallSentinel
export const metadata: Metadata = {
  title: "CallSentinel - Ransomware Call Detection Training",
  description:
    "Consent-first defensive training platform for recognizing and responding to ransomware extortion attempts",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
