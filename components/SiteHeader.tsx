'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import HeaderActions from './HeaderActions'

// トップ（地図）ページは地図上にフローティングUIを置くため共通ヘッダーを出さない
export default function SiteHeader() {
  const pathname = usePathname()
  if (pathname === '/') return null

  return (
    <header className="relative z-[1100] bg-white dark:bg-gray-800 shadow-sm transition-colors">
      <div className="px-3 sm:px-4 lg:px-6 h-14 flex items-center">
        <div className="flex w-full justify-between items-center gap-2">
          <div className="min-w-0 flex items-baseline gap-3">
            <Link href="/" className="block text-sm sm:text-lg font-bold leading-tight text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <span className="sm:hidden">JP Conference<br />History Map</span>
              <span className="hidden sm:inline whitespace-nowrap">JP Conference History Map</span>
            </Link>
            <p className="hidden lg:block text-xs text-gray-500 dark:text-gray-400 truncate">
              全国のIT技術カンファレンスの開催履歴を地図で探索
            </p>
          </div>
          <HeaderActions />
        </div>
      </div>
    </header>
  )
}
