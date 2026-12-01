// 佔位畫面：功能還沒做之前先顯示這個
type PlaceholderProps = {
  /** 說明這一頁之後會有什麼 */
  description: string;
};

export default function Placeholder({ description }: PlaceholderProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-slate-500">
      <p>{description}</p>
      <p className="mt-2 text-sm">（功能製作中）</p>
    </div>
  );
}
