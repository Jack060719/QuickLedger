// 路由設定：哪個網址顯示哪一頁
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import AddPage from './pages/AddPage';
import ListPage from './pages/ListPage';
import SettingsPage from './pages/SettingsPage';
import StatsPage from './pages/StatsPage';

export default function App() {
  return (
    <Routes>
      {/* 所有頁面都包在 AppLayout 裡，共用標題列與底部分頁 */}
      <Route element={<AppLayout />}>
        <Route index element={<AddPage />} />
        <Route path="list" element={<ListPage />} />
        <Route path="stats" element={<StatsPage />} />
        <Route path="settings" element={<SettingsPage />} />
        {/* 找不到的網址一律回首頁 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
