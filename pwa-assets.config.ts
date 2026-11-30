// 由 public/favicon.svg 產生各尺寸 PWA 圖示（含 iPhone 用的 apple-touch-icon）
// 改了圖示後執行：npm run icons，再把 public/ 裡新產生的 PNG 一起 commit
import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';

export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    // apple-touch-icon 與 maskable 圖示用主題色當底，避免 iPhone 上出現黑邊
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#0f766e' } },
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#0f766e' } },
  },
  images: ['public/favicon.svg'],
});
