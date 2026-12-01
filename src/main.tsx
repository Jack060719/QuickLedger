// 程式進入點：把 <App /> 掛到 index.html 的 #root 上
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

// TanStack Query：之後（T2 起）負責向 Supabase 抓資料並快取
const queryClient = new QueryClient();

// 註冊 Service Worker（離線快取、自動更新）
registerSW({ immediate: true });

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('找不到 #root 元素');
}

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* HashRouter：網址長得像 .../QuickLedger/#/list，GitHub Pages 重新整理也不會 404 */}
      <HashRouter>
        <App />
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
);
