import type { ExtensionMessage } from '@/shared/messaging'
import { DEFAULT_SETTINGS, getSettings } from '@/shared/storage'

async function syncBadge(enabled: boolean, badgeText: string) {
  await chrome.action.setBadgeText({
    text: enabled ? badgeText.slice(0, 4) : '',
  })
  await chrome.action.setBadgeBackgroundColor({
    color: enabled ? '#2563eb' : '#94a3b8',
  })
}

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    await chrome.storage.sync.set(DEFAULT_SETTINGS)
  }
  const settings = await getSettings()
  await syncBadge(settings.enabled, settings.badgeText)
})

chrome.runtime.onStartup.addListener(async () => {
  const settings = await getSettings()
  await syncBadge(settings.enabled, settings.badgeText)
})

chrome.storage.onChanged.addListener(async (changes, areaName) => {
  if (areaName !== 'sync') return
  if (changes.enabled || changes.badgeText) {
    const settings = await getSettings()
    await syncBadge(settings.enabled, settings.badgeText)
  }
})

chrome.runtime.onMessage.addListener(
  (message: ExtensionMessage, _sender, sendResponse) => {
    if (message.type === 'PING') {
      sendResponse({ ok: true, timestamp: Date.now() })
      return false
    }
    return false
  },
)
