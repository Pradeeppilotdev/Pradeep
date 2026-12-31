import SmoothScroll from '@/components/SmoothScroll'
import { Inter, JetBrains_Mono } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import ScrollAnimator from '@/components/ScrollAnimator'
import CelestialBackground from '@/components/CelestialBackground'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const jetbrainsMono = JetBrains_Mono({
  preload: false,
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

const siteUrl = 'https://pradeeppilot.xyz'
const title = 'Chandrapradeep R (Pradeep) — Full-Stack Engineer & AI Developer'
const description =
  "Explore Chandrapradeep’s projects in applied AI, full-stack development, developer tools, IoT and Web3. View demos, engineering case studies and open-source work."

export const metadata = {
  verification: process.env.GOOGLE_SITE_VERIFICATION ? {google:process.env.GOOGLE_SITE_VERIFICATION} : undefined,
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Chandrapradeep R', 'Full-stack engineer', 'Applied AI', 'Developer tools',
    'TypeScript', 'AI agents', 'IoT', 'Web3',
  ],
  authors: [{ name: 'Chandrapradeep R', url: siteUrl }],
  creator: 'Chandrapradeep R',
  alternates: { canonical: siteUrl },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: 'Chandrapradeep R (Pradeep) — Full-Stack Engineer & AI Developer',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    creator: '@pradeeppilot2k5',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{const w=console.warn;console.warn=function(){if(arguments[0]&&typeof arguments[0]==='string'&&arguments[0].includes('THREE.Clock'))return;w.apply(console,arguments)}}catch(e){}})();try{const t=localStorage.getItem('theme');const th=t||'dark';if(th==='dark')document.documentElement.classList.add('dark')}catch(e){}
          `,
        }} />
      </head>
      <body>
        <ThemeProvider>
          <SmoothScroll />
          <CelestialBackground />
            <div className="site-shell" style={{ position: 'relative', zIndex: 1 }}>
              <a className="skip-link" href="#content">Skip to content</a>
              <Navbar />
              <div id="content" tabIndex={-1} />
              <ScrollAnimator />
              {children}
            </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
