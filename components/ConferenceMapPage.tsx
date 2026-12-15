'use client'

import { useState, useMemo, useEffect } from 'react'
import { SlidersHorizontal, X, ChevronLeft } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'
import type { Conference, ConferenceEventWithVenue } from '@/types/conference'
import Link from 'next/link'
import FilterPanel from './FilterPanel'
import HeaderActions from './HeaderActions'
import { filterEvents } from '@/lib/utils'
import { parseUrlParams, updateUrlWithParams, type FilterParams } from '@/lib/url-params'
import { useDynamicFilters } from '@/hooks/useDynamicFilters'

const ConferenceMap = dynamic(() => import('./ConferenceMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 transition-colors">
      <p className="text-gray-500 dark:text-gray-400">地図を読み込み中...</p>
    </div>
  ),
})

interface ConferenceMapPageProps {
  conferences: Conference[]
  events: ConferenceEventWithVenue[]
}

export default function ConferenceMapPage({
  conferences,
  events,
}: ConferenceMapPageProps) {
  const searchParams = useSearchParams()
  const [filters, setFilters] = useState<FilterParams>({
    years: [],
    categories: [],
    programmingLanguages: [],
    prefectures: [],
    offlineOnly: false,
    hybridOnly: false,
    searchQuery: '',
    venueSearchQuery: '',
  })
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    if (!isInitialized) {
      const initialFilters = parseUrlParams(searchParams)
      setFilters(initialFilters)
      setIsInitialized(true)
    }
  }, [searchParams, isInitialized])

  const handleFilterChange = (newFilters: FilterParams) => {
    setFilters(newFilters)
    updateUrlWithParams(newFilters, true)
  }

  const filteredEvents = useMemo(
    () => filterEvents(events, conferences, filters),
    [events, conferences, filters]
  )

  // 動的フィルタリング機能を使用
  const {
    availableYears,
    availableCategories: allCategories,
    availableProgrammingLanguages,
    availablePrefectures,
  } = useDynamicFilters(events, conferences, filters)

  const [panelOpen, setPanelOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    // PCではパネルを初期表示
    const desktop = window.matchMedia('(min-width: 1024px)').matches
    setIsDesktop(desktop)
    if (desktop) setPanelOpen(true)
  }, [])

  const activeFilterCount =
    filters.years.length +
    filters.categories.length +
    filters.programmingLanguages.length +
    filters.prefectures.length +
    (filters.offlineOnly ? 1 : 0) +
    (filters.hybridOnly ? 1 : 0) +
    (filters.searchQuery.trim() ? 1 : 0) +
    (filters.venueSearchQuery.trim() ? 1 : 0)

  return (
    <div className="fixed inset-x-0 bottom-0 top-10 z-0">
      {/* 地図（全画面） */}
      <div className="absolute inset-0">
        <ConferenceMap
          events={filteredEvents}
          conferences={conferences}
          highlightVenueId={filters.venueId}
          leftPadding={isDesktop && panelOpen ? 360 : 0}
        />
      </div>

      {/* 上部バー: モバイルはブランド+ナビ / PCはナビのみ右上 */}
      <div className="absolute z-[1000] top-3 left-3 right-3 lg:left-auto flex items-center justify-between gap-2 pl-3 pr-1 py-1 lg:pl-1 rounded-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur shadow-lg">
        <Link href="/" className="lg:hidden text-sm font-bold leading-tight text-gray-900 dark:text-gray-100">
          JP Conference<br />History Map
        </Link>
        <HeaderActions />
      </div>

      {/* PC: パネルを閉じた時のブランド+開くボタン */}
      {!panelOpen && (
        <div className="hidden lg:flex absolute z-[1000] top-3 left-3 items-center gap-3 pl-4 pr-1 py-1 rounded-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur shadow-lg">
          <Link href="/" className="text-lg font-bold text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 whitespace-nowrap">
            JP Conference History Map
          </Link>
          <FilterButton onClick={() => setPanelOpen(true)} count={activeFilterCount} />
        </div>
      )}

      {/* モバイル: フィルター開くボタン */}
      {!panelOpen && (
        <div className="lg:hidden absolute z-[1000] left-3 bottom-8">
          <FilterButton
            onClick={() => setPanelOpen(true)}
            count={activeFilterCount}
            suffix={`${filteredEvents.length}件`}
            floating
          />
        </div>
      )}

      {/* 件数チップ */}
      <div className="hidden sm:block absolute z-[1000] left-1/2 -translate-x-1/2 bottom-6 pointer-events-none">
        <div className="px-3 py-1.5 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-md text-xs text-gray-700 dark:text-gray-200 whitespace-nowrap">
          表示中 <span className="font-bold text-gray-900 dark:text-white">{filteredEvents.length}</span> / {events.length} 件
          <span className="hidden sm:inline">・カンファレンス {conferences.length} 件</span>
        </div>
      </div>

      {/* モバイル: 背景オーバーレイ */}
      {panelOpen && (
        <div
          className="lg:hidden absolute inset-0 z-[1001] bg-black/30"
          onClick={() => setPanelOpen(false)}
        />
      )}

      {/* フィルターパネル（PC: 左フローティング / モバイル: ボトムシート） */}
      <div
        className={`absolute z-[1002] transition-transform duration-300
          inset-x-0 bottom-0 max-h-[75%] rounded-t-2xl
          lg:inset-x-auto lg:left-3 lg:top-3 lg:bottom-3 lg:w-[340px] lg:max-h-none lg:rounded-2xl
          bg-white dark:bg-gray-800 shadow-2xl flex flex-col overflow-hidden
          ${panelOpen ? 'translate-y-0 lg:translate-x-0' : 'translate-y-full lg:translate-y-0 lg:-translate-x-[calc(100%+1rem)]'}`}
      >
        <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-gray-100 dark:border-gray-700">
          <div className="lg:hidden absolute left-1/2 -translate-x-1/2 top-1.5 w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
          <div className="min-w-0">
            <Link href="/" className="hidden lg:block text-lg font-bold leading-tight text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400">
              JP Conference History Map
            </Link>
            <p className="hidden lg:block text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              全国のIT技術カンファレンスの開催履歴を地図で探索
            </p>
            <span className="lg:hidden text-sm text-gray-600 dark:text-gray-300">
              表示中 <span className="font-bold text-gray-900 dark:text-white">{filteredEvents.length}</span> 件
            </span>
          </div>
          <button
            onClick={() => setPanelOpen(false)}
            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-300"
            aria-label="フィルターを閉じる"
          >
            <X className="w-5 h-5 lg:hidden" />
            <ChevronLeft className="w-5 h-5 hidden lg:block" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          <FilterPanel
            availableYears={availableYears}
            availableCategories={allCategories}
            availableProgrammingLanguages={availableProgrammingLanguages}
            availablePrefectures={availablePrefectures}
            initialFilters={filters}
            isInitialized={isInitialized}
            onFilterChange={handleFilterChange}
            embedded
          />
        </div>
      </div>
    </div>
  )
}

function FilterButton({
  onClick,
  count,
  suffix,
  floating = false,
}: {
  onClick: () => void
  count: number
  suffix?: string
  floating?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-gray-800 dark:text-gray-100 transition-colors ${
        floating
          ? 'bg-white dark:bg-gray-800 shadow-lg border border-gray-200 dark:border-gray-700 py-2.5'
          : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
    >
      <SlidersHorizontal className="w-4 h-4" />
      フィルター
      {suffix && <span className="text-xs text-gray-500 dark:text-gray-400">{suffix}</span>}
      {count > 0 && (
        <span className="ml-1 min-w-[20px] h-5 px-1.5 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  )
}
