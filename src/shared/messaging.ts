export interface PageInfo {
  title: string
  url: string
  linkCount: number
  imageCount: number
}

export type ExtensionMessage =
  | { type: 'PING' }
  | { type: 'GET_PAGE_INFO' }
  | { type: 'HIGHLIGHT_PAGE'; payload: { color: string } }

export interface MessageResponseMap {
  PING: { ok: true; timestamp: number }
  GET_PAGE_INFO: PageInfo
  HIGHLIGHT_PAGE: { ok: true }
}

export async function sendMessageToBackground<T extends ExtensionMessage>(
  message: T,
): Promise<MessageResponseMap[T['type']]> {
  return chrome.runtime.sendMessage(message)
}

export async function sendMessageToActiveTab<T extends ExtensionMessage>(
  message: T,
): Promise<MessageResponseMap[T['type']]> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) {
    throw new Error('未找到当前活动标签页')
  }
  return chrome.tabs.sendMessage(tab.id, message)
}
