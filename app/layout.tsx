import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceFollow – Auto Follow-Up on Unpaid Invoices',
  description: 'Automatically send escalating follow-up emails on unpaid contractor invoices. Connect QuickBooks or FreshBooks and get paid faster.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="dea96812-f23d-478d-88a6-a9ce4b042c20"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
