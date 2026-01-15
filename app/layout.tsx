import type { Metadata } from 'next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { AdminProvider } from '@/contexts/AdminContext'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'

export const metadata: Metadata = {
  title: '奇门遁甲排盘 - 玄天派 · 时家派',
  description: '传统奇门遁甲排盘工具，支持玄天派和时家派，包含完整的用户系统和管理后台',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: 'cover',
  },
  themeColor: '#0d0d14',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: '奇门遁甲',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-screen bg-ink-800 text-white" suppressHydrationWarning>
        {/* 背景装饰 */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          {/* 渐变背景 */}
          <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-800 to-ink-700"></div>
          {/* 微妙的光晕效果 */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <AuthProvider>
          <AdminProvider>
            <Navbar />
            <main className="relative z-10">
              {children}
            </main>
            <BottomNav />
          </AdminProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
