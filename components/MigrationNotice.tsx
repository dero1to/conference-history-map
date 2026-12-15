// 新サイト (tech-conference.jp) への移行告知。全ページ最上部に固定表示する。
// 高さは h-10 (2.5rem) 固定。地図ページは fixed レイアウトなので top-10 でこの分を空けている。
export const NEW_SITE_URL = 'https://tech-conference.jp'

export default function MigrationNotice() {
  return (
    <div className="fixed inset-x-0 top-0 z-[1200] h-10 flex items-center justify-center gap-2 px-3 bg-blue-600 text-white text-xs sm:text-sm">
      <span className="truncate">
        <span className="hidden sm:inline">このサイトは更新を終了し、</span>
        新サイトへ移行しました
        <span className="hidden sm:inline">。情報の追加・修正は新サイトで受け付けています</span>
      </span>
      <a
        href={NEW_SITE_URL}
        className="shrink-0 font-bold underline underline-offset-2 hover:text-blue-100"
      >
        tech-conference.jp →
      </a>
    </div>
  )
}
