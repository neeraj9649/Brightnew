import { useState } from "react";
import classNames from "classnames";
import dayjs, { type Dayjs } from "dayjs";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface CalendarProps {
  value?: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const Calendar = ({ value, onChange, minDate, maxDate, className }: CalendarProps) => {
  const [month, setMonth] = useState<Dayjs>(dayjs(value ?? undefined).startOf("month"));
  const selected = value ? dayjs(value) : null;

  const start = month.startOf("week");
  const days = Array.from({ length: 42 }, (_, i) => start.add(i, "day"));

  const isDisabled = (d: Dayjs) =>
    (minDate && d.isBefore(dayjs(minDate), "day")) || (maxDate && d.isAfter(dayjs(maxDate), "day"));

  return (
    <div className={classNames("w-72 rounded-lg border border-gray-200 bg-white p-3 shadow-sm", className)}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => setMonth((m) => m.subtract(1, "month"))} className="rounded p-1 hover:bg-gray-100">
          <FiChevronLeft />
        </button>
        <span className="text-sm font-semibold">{month.format("MMMM YYYY")}</span>
        <button type="button" aria-label="Next month" onClick={() => setMonth((m) => m.add(1, "month"))} className="rounded p-1 hover:bg-gray-100">
          <FiChevronRight />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs">
        {WEEK_DAYS.map((d) => <span key={d} className="py-1 font-medium text-gray-500">{d}</span>)}
        {days.map((d) => {
          const disabled = isDisabled(d);
          const isSelected = selected?.isSame(d, "day");
          return (
            <button
              key={d.toISOString()}
              type="button"
              disabled={!!disabled}
              onClick={() => onChange(d.toDate())}
              className={classNames(
                "rounded py-1.5",
                d.month() !== month.month() && "text-gray-300",
                d.isSame(dayjs(), "day") && !isSelected && "font-semibold text-blue",
                isSelected ? "bg-blue text-white" : "hover:bg-gray-100",
                disabled && "cursor-not-allowed opacity-40",
              )}
            >
              {d.date()}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
