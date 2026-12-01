import classNames from "classnames";

interface ProgressBarProps {
  value: number; // 0–100
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
}

const ProgressBar = ({ value, className, barClassName, showLabel = false }: ProgressBarProps) => {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={classNames("flex items-center gap-2", className)}>
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200"
        role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}
      >
        <div className={classNames("h-full rounded-full bg-blue transition-all", barClassName)} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="w-10 text-right text-xs text-gray-600">{pct}%</span>}
    </div>
  );
};

export default ProgressBar;
