import { useEffect, useState, type FormEvent } from 'react'
import { useSettings } from '@/shared/storage'

export default function App() {
  const { settings, loading, updateSettings, resetSettings } = useSettings()
  const [badgeText, setBadgeText] = useState(settings.badgeText)
  const [highlightColor, setHighlightColor] = useState(settings.highlightColor)
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    setBadgeText(settings.badgeText)
    setHighlightColor(settings.highlightColor)
  }, [settings.badgeText, settings.highlightColor])

  const showSaved = () => {
    setSavedNotice(true)
    window.setTimeout(() => setSavedNotice(false), 2000)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    await updateSettings({
      badgeText: badgeText.trim().slice(0, 4),
      highlightColor,
    })
    showSaved()
  }

  const handleReset = async () => {
    await resetSettings()
    showSaved()
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        加载设置中...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-xl">
        <header className="mb-6 flex items-center gap-3">
          <img src="/icons/icon_48.png" alt="Logo" className="h-10 w-10 rounded-xl" />
          <div>
            <h1 className="text-xl font-bold">扩展设置</h1>
            <p className="text-sm text-slate-500">
              配置通过 chrome.storage.sync 自动同步，并实时生效
            </p>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-900">启用扩展功能</p>
              <p className="text-xs text-slate-500">关闭后将隐藏图标角标并暂停功能</p>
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
          </div>

          <hr className="border-slate-100" />

          <div>
            <label htmlFor="badgeText" className="block text-sm font-medium text-slate-900">
              图标角标文字
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              显示在浏览器工具栏图标右下角（最多 4 个字符，留空则不显示）
            </p>
            <input
              id="badgeText"
              type="text"
              maxLength={4}
              value={badgeText}
              onChange={(e) => setBadgeText(e.target.value)}
              placeholder="例如: ON"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="highlightColor" className="block text-sm font-medium text-slate-900">
              页面高亮边框颜色
            </label>
            <p className="mt-0.5 text-xs text-slate-500">
              在 Popup 点击「高亮当前页」时使用的边框颜色
            </p>
            <div className="mt-2 flex items-center gap-3">
              <input
                id="highlightColor"
                type="color"
                value={highlightColor}
                onChange={(e) => setHighlightColor(e.target.value)}
                className="h-9 w-14 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
              />
              <span className="font-mono text-xs text-slate-600">{highlightColor}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              恢复默认
            </button>

            <div className="flex items-center gap-3">
              {savedNotice && (
                <span className="text-xs font-medium text-emerald-600">已保存 ✓</span>
              )}
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                保存设置
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
