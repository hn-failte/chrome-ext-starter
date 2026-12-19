import { defineManifest } from '@crxjs/vite-plugin'
import pkg from './package.json' with { type: 'json' }

export default defineManifest({
  manifest_version: 3,
  name: 'Chrome Extension Template',
  version: pkg.version,
  description: pkg.description,
  icons: {
    16: 'icons/icon_16.png',
    32: 'icons/icon_32.png',
    48: 'icons/icon_48.png',
    128: 'icons/icon_128.png',
  },
  action: {
    default_title: 'Chrome Extension Template',
    default_popup: 'src/popup/index.html',
    default_icon: {
      16: 'icons/icon_16.png',
      32: 'icons/icon_32.png',
      48: 'icons/icon_48.png',
      128: 'icons/icon_128.png',
    },
  },
  options_page: 'src/options/index.html',
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  content_scripts: [
    {
      matches: ['https://*/*', 'http://*/*'],
      js: ['src/content/index.ts'],
      run_at: 'document_idle',
    },
  ],
  permissions: ['storage', 'activeTab'],
})
