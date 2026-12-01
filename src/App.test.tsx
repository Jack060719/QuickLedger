// App 外殼的測試：底部分頁切換、重新整理停在同一頁、設定入口
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HashRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

/** 跟正式環境一樣用 HashRouter 包起來渲染 App */
function renderApp() {
  return render(
    <HashRouter>
      <App />
    </HashRouter>,
  );
}

/** 取得底部分頁列裡的某個分頁連結 */
function getTab(name: string) {
  const nav = screen.getByRole('navigation', { name: '主要分頁' });
  // 在 nav 範圍內找，避免抓到其他同名文字
  return Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === name)!;
}

describe('App 外殼', () => {
  beforeEach(() => {
    // 每個測試都從首頁開始
    window.location.hash = '#/';
  });

  it('預設顯示「記一筆」頁', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('記一筆');
    expect(getTab('記一筆')).toHaveAttribute('aria-current', 'page');
  });

  it('點底部分頁可以切換頁面，網址也跟著變', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(getTab('明細'));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('明細');
    expect(window.location.hash).toBe('#/list');
    expect(getTab('明細')).toHaveAttribute('aria-current', 'page');
    expect(getTab('記一筆')).not.toHaveAttribute('aria-current');

    await user.click(getTab('統計'));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('統計');
    expect(window.location.hash).toBe('#/stats');

    await user.click(getTab('記一筆'));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('記一筆');
    expect(window.location.hash).toBe('#/');
  });

  it('重新整理（直接用 #/stats 開啟）會停在統計頁', () => {
    window.location.hash = '#/stats';
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('統計');
    expect(getTab('統計')).toHaveAttribute('aria-current', 'page');
  });

  it('右上角設定按鈕可以進入設定頁', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('link', { name: '設定' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('設定');
    expect(window.location.hash).toBe('#/settings');
  });

  it('不存在的網址會導回首頁', () => {
    window.location.hash = '#/not-exist';
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('記一筆');
  });
});
