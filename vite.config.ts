/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// 主題色：網址列、加入主畫面後的狀態列都會用到
const THEME_COLOR = '#0f766e';

export default defineConfig({
  // GitHub Pages 網址是 https://<帳號>.github.io/QuickLedger/，所以所有檔案路徑都要加上 /QuickLedger/
  base: '/QuickLedger/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // generateSW：由外掛自動產生 Service Worker，負責離線快取，不用自己寫
      strategies: 'generateSW',
      // 有新版本時自動更新（下次開啟 App 就是新版）
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: '快記 QuickLedger',
        short_name: '快記',
        description: '大學生的快速記帳 App',
        lang: 'zh-TW',
        theme_color: THEME_COLOR,
        background_color: '#ffffff',
        // standalone：加入主畫面後以全螢幕開啟，沒有瀏覽器網址列
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/QuickLedger/',
        scope: '/QuickLedger/',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
      },
    }),
  ],
  test: {
    // 測試在模擬的瀏覽器環境（jsdom）裡跑
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
