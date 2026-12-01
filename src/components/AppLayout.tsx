// App 外殼：上方標題列（右上角有設定）＋ 中間內容 ＋ 底部三個分頁
import type { ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { SETTINGS_ROUTE, TAB_ROUTES, getPageTitle } from '../routes';
import { ChartIcon, GearIcon, ListIcon, PlusIcon } from './icons';

// 每個分頁對應的圖示
const TAB_ICONS: Record<(typeof TAB_ROUTES)[number]['path'], ReactNode> = {
  '/': <PlusIcon className="h-6 w-6" />,
  '/list': <ListIcon className="h-6 w-6" />,
  '/stats': <ChartIcon className="h-6 w-6" />,
};

export default function AppLayout() {
  const { pathname } = useLocation();

  return (
    // min-h-dvh：撐滿整個手機畫面高度；max-w-md：在電腦上看也維持手機寬度
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white">
      {/* 上方標題列；pt 加上 safe-area，避免被 iPhone 瀏海蓋住 */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 pt-[env(safe-area-inset-top)]">
        <h1 className="py-3 text-lg font-bold">{getPageTitle(pathname)}</h1>
        {/* 設定入口：h-11 w-11 = 44×44px，手指才好按 */}
        <Link
          to={SETTINGS_ROUTE.path}
          aria-label={SETTINGS_ROUTE.label}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          <GearIcon className="h-6 w-6" />
        </Link>
      </header>

      {/* 各頁內容；下方留空間給固定在底部的分頁列，才不會被蓋住 */}
      <main className="flex-1 px-4 pt-4 pb-[calc(5rem+env(safe-area-inset-bottom))]">
        <Outlet />
      </main>

      {/* 底部分頁列：固定在畫面最下方；pb 加上 safe-area，避開 iPhone 底部橫條 */}
      <nav
        aria-label="主要分頁"
        className="fixed inset-x-0 bottom-0 z-10 mx-auto w-full max-w-md border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="flex">
          {TAB_ROUTES.map((tab) => (
            <li key={tab.path} className="flex-1">
              <NavLink
                to={tab.path}
                // end：讓「/」只在首頁時才算選中，不會每一頁都亮起來
                end
                className={({ isActive }) =>
                  [
                    // min-h-14 = 56px 高，整格都可以點
                    'flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium',
                    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700',
                    isActive ? 'text-teal-700' : 'text-slate-500',
                  ].join(' ')
                }
              >
                {TAB_ICONS[tab.path]}
                <span>{tab.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
