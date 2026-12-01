// getPageTitle 是純函式，直接測輸入輸出
import { describe, expect, it } from 'vitest';
import { getPageTitle } from './routes';

describe('getPageTitle', () => {
  it.each([
    ['/', '記一筆'],
    ['/list', '明細'],
    ['/stats', '統計'],
    ['/settings', '設定'],
    ['/unknown', '快記'],
  ])('%s → %s', (pathname, title) => {
    expect(getPageTitle(pathname)).toBe(title);
  });
});
