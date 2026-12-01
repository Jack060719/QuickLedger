// 所有頁面的網址與名稱集中在這裡，底部分頁與標題列都從這裡讀
export type TabRoute = {
  /** 網址路徑（HashRouter 下會顯示成 #/list 這種樣子） */
  path: string;
  /** 顯示在底部分頁與標題列的中文名稱 */
  label: string;
};

/** 底部三個分頁，順序就是畫面上由左到右的順序 */
export const TAB_ROUTES = [
  { path: '/', label: '記一筆' },
  { path: '/list', label: '明細' },
  { path: '/stats', label: '統計' },
] as const satisfies readonly TabRoute[];

/** 右上角的設定頁 */
export const SETTINGS_ROUTE = { path: '/settings', label: '設定' } as const satisfies TabRoute;

/** 依目前網址找出頁面名稱（給標題列用） */
export function getPageTitle(pathname: string): string {
  if (pathname === SETTINGS_ROUTE.path) return SETTINGS_ROUTE.label;
  const tab = TAB_ROUTES.find((route) => route.path === pathname);
  return tab ? tab.label : '快記';
}
