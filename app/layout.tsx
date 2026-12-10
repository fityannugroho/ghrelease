import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import QueryClientProvider from '@/components/QueryClientProvider'
import { Toaster } from '@/components/ui/sonner'
import { APP_NAME } from '@/lib/const'
import { OG_IMAGE, SITE_URL } from '@/lib/site'

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
})
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
})

const title: Metadata['title'] = {
  template: `%s | ${APP_NAME}`,
  default: APP_NAME,
}

const description: Metadata['description'] =
  'GitHub Release page with better UX. Read and discover GitHub repository release notes with ease.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: APP_NAME,
    title,
    description,
    url: '/',
    images: OG_IMAGE,
  },
  twitter: {
    card: 'summary_large_image',
    site: APP_NAME,
    title,
    description,
    images: OG_IMAGE,
  },
  keywords: `${APP_NAME}, github, release, release viewer, reader, github repository, github tags, github versions, github release, web tools`,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {process.env.UMAMI_SCRIPT_URL && process.env.UMAMI_WEBSITE_ID && (
        <Script
          src={process.env.UMAMI_SCRIPT_URL}
          data-website-id={process.env.UMAMI_WEBSITE_ID}
          defer
        />
      )}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryClientProvider>{children}</QueryClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
