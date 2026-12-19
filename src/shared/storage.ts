import { useCallback, useEffect, useState } from 'react'

export interface ExtensionSettings {
  enabled: boolean
  count: number
  badgeText: string
  highlightColor: string
}

export const DEFAULT_SETTINGS: ExtensionSettings = {
  enabled: true,
  count: 0,
  badgeText: 'ON',
  highlightColor: '#3b82f6',
}

export async function getSettings(): Promise<ExtensionSettings> {
  const stored = await chrome.storage.sync.get(Object.keys(DEFAULT_SETTINGS))
  return {
    ...DEFAULT_SETTINGS,
    ...(stored as Partial<ExtensionSettings>),
  }
}

export async function updateSettings(
  partial: Partial<ExtensionSettings>,
): Promise<ExtensionSettings> {
  const current = await getSettings()
  const next: ExtensionSettings = { ...current, ...partial }
  await chrome.storage.sync.set(next)
  return next
}

export async function resetSettings(): Promise<ExtensionSettings> {
  await chrome.storage.sync.set(DEFAULT_SETTINGS)
  return { ...DEFAULT_SETTINGS }
}

/**
 * React hook for reading and updating chrome.storage.sync with live cross-context updates.
 */
export function useSettings() {
  const [settings, setSettings] = useState<ExtensionSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    getSettings()
      .then((initial) => {
        if (mounted) {
          setSettings(initial)
          setLoading(false)
        }
      })
      .catch(() => {
        if (mounted) setLoading(false)
      })

    const handleStorageChange = (
      changes: Record<string, chrome.storage.StorageChange>,
      areaName: string,
    ) => {
      if (areaName !== 'sync') return
      setSettings((prev) => {
        const updated = { ...prev }
        for (const key of Object.keys(DEFAULT_SETTINGS) as Array<keyof ExtensionSettings>) {
          if (changes[key]?.newValue !== undefined) {
            ;(updated[key] as unknown) = changes[key].newValue
          }
        }
        return updated
      })
    }

    chrome.storage.onChanged.addListener(handleStorageChange)
    return () => {
      mounted = false
      chrome.storage.onChanged.removeListener(handleStorageChange)
    }
  }, [])

  const save = useCallback(async (partial: Partial<ExtensionSettings>) => {
    const next = await updateSettings(partial)
    setSettings(next)
    return next
  }, [])

  const reset = useCallback(async () => {
    const next = await resetSettings()
    setSettings(next)
    return next
  }, [])

  return { settings, loading, updateSettings: save, resetSettings: reset }
}
