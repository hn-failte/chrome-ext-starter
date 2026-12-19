import { useState } from 'react'
import { sendMessageToActiveTab, type PageInfo } from '@/shared/messaging'
import { useSettings } from '@/shared/storage'

export default function App() {
  const { settings, loading, updateSettings } = useSettings()
  const [pageInfo, setPageInfo] = useState<PageInfo | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleInspectPage = async () => {
    setError(null)
    try {
      const info = await sendMessageToActiveTab({ type: 'GET_PAGE_INFO' })
      setPageInfo(info)
    } catch {
      setPageInfo(null)
      setError('当前页面不支持内容脚本（例如 chrome:// 或扩展商店页面），或请先刷新页面。')
    }
  }

  const handleHighlightPage = async () => {
    setError(null)
    try {
      await sendMessageToActiveTab({
        type: 'HIGHLIGHT_PAGE',
        payload: { color: settings.highlightColor },
      })
    } catch {
      setError('无法向当前标签页发送消息，请刷新普通网页后重试。')
    }
  }

  const openOptions = () => {
    chrome.runtime.openOptionsPage()
  }

  if (loading) {
    return (
      <div className="flex h-48 w-[340px] items-center justify-center text-sm text-slate-500">
        加载中...
      </div>
    )
  }

  return (
    <div className="w-[340px] bg-slate-50 p-4 text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2.5">
          <img src="/icons/icon_48.png" alt="Logo" className="h-8 w-8 rounded-lg" />
          <div>
            <h1 className="text-sm font-semibold leading-tight">Chrome Extension</h1>
            <p className="text-xs text-slate-500">MV3 · React · TypeScript</p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.enabled}
          onClick={() => updateSettings({ enabled: !settings.enabled })}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
            settings.enabled ? 'bg-blue-600' : 'bg-slate-300'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
              settings.enabled ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          />
        </button>
      </header>

      <section className="mt-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">持久化计数器 (chrome.storage)</p>
            <p className="mt-0.5 text-2xl font-bold tabular-nums text-slate-900">
              {settings.count}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => updateSettings({ count: settings.count - 1 })}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium hover:bg-slate-100"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ count: settings.count + 1 })}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700"
            >
              +
            </button>
          </div>
        </div>
      </section>

      <section className="mt-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <p className="text-xs font-medium text-slate-500">Content Script 通信示例</p>
        <div className="mt-2.5 flex gap-2">
          <button
            type="button"
            onClick={handleInspectPage}
            className="flex-1 cursor-pointer rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
          >
            读取页面信息
          </button>
          <button
            type="button"
            onClick={handleHighlightPage}
            className="flex-1 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
          >
            高亮当前页
          </button>
        </div>

        {error && (
          <p className="mt-2.5 rounded-lg bg-amber-50 p-2 text-xs text-amber-700">{error}</p>
        )}

        {pageInfo && (
          <div className="mt-2.5 space-y-1 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">
            <p className="truncate font-medium text-slate-800" title={pageInfo.title}>
              {pageInfo.title}
            </p>
            <p className="truncate text-[11px] text-slate-400" title={pageInfo.url}>
              {pageInfo.url}
            </p>
            <div className="flex gap-3 pt-1 text-[11px] text-slate-500">
              <span>链接: {pageInfo.linkCount}</span>
              <span>图片: {pageInfo.imageCount}</span>
            </div>
          </div>
        )}
      </section>

      <footer className="mt-4 flex items-center justify-between pt-1 text-xs text-slate-500">
        <span>状态: {settings.enabled ? '已启用' : '已暂停'}</span>
        <button
          type="button"
          onClick={openOptions}
          className="cursor-pointer font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          打开设置页 →
        </button>
      </footer>
    </div>
  )
}
