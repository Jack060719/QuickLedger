// 每個測試檔執行前都會先跑這裡
// jest-dom 提供 toBeInTheDocument() 等好讀的斷言
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// 每個測試結束後清掉畫面，避免互相影響
afterEach(() => {
  cleanup();
});
