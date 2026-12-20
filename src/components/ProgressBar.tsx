interface Props {
  /** 지금 보고 있는 문항 번호 (1부터) */
  current: number;
  total: number;
  /** 채워진 비율 (0 ~ 1) */
  value: number;
}

export default function ProgressBar({ current, total, value }: Props) {
  const percent = Math.round(value * 100);

  return (
    <div className="sticky top-0 z-10 bg-[var(--background)]/90 pt-4 pb-3 backdrop-blur">
      <div className="mb-2 flex items-center justify-between text-sm font-semibold">
        <span className="text-violet-700">
          {current} <span className="text-neutral-400">/ {total}</span>
        </span>
        <span className="text-neutral-500">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="검사 진행률"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={Math.round(value * total)}
        aria-valuetext={`${total}문항 중 ${current}번째 문항`}
        className="h-2.5 overflow-hidden rounded-full bg-violet-100"
      >
        <div
          className="h-full rounded-full bg-violet-600 transition-[width] duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
