import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: 'useFootgun — React Hooks Anti-Patterns',
  description: 'Learn what NOT to do with React hooks. A community-driven reference guide.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans min-h-screen`}>
        <header className="border-b border-gray-800">
          <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="font-mono font-bold text-xl hover:text-footgun-bad transition-colors">
              useFootgun<span className="text-footgun-bad">()</span>
            </Link>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/hooks" className="hover:text-white transition-colors">Hooks</Link>
              <a
                href="https://github.com/yourusername/usefootgun"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
