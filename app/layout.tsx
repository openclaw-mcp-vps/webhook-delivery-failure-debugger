import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Webhook Failure Debugger — Debug webhook delivery failures instantly',
  description: 'Capture failed webhook deliveries, analyze failure reasons, and get debugging insights. Built for API developers and integration engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e605d897-4b3d-4d6c-a945-68e404a29887"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
