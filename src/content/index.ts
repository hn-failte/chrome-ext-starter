import type { ExtensionMessage, PageInfo } from '@/shared/messaging'

function flashPageOutline(color: string) {
  const previousOutline = document.body.style.outline
  const previousOffset = document.body.style.outlineOffset

  document.body.style.outline = `4px solid ${color}`
  document.body.style.outlineOffset = '-4px'

  window.setTimeout(() => {
    document.body.style.outline = previousOutline
    document.body.style.outlineOffset = previousOffset
  }, 1200)
}

chrome.runtime.onMessage.addListener(
  (message: ExtensionMessage, _sender, sendResponse) => {
    if (message.type === 'GET_PAGE_INFO') {
      const info: PageInfo = {
        title: document.title || '(无标题)',
        url: window.location.href,
        linkCount: document.querySelectorAll('a').length,
        imageCount: document.querySelectorAll('img').length,
      }
      sendResponse(info)
      return false
    }

    if (message.type === 'HIGHLIGHT_PAGE') {
      flashPageOutline(message.payload.color)
      sendResponse({ ok: true })
      return false
    }

    return false
  },
)
