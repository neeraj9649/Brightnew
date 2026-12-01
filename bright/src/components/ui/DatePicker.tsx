import { useState } from "react";
import classNames from "classnames";
import dayjs from "dayjs";
import { FiCalendar } from "react-icons/fi";
import Calendar from "./Calendar";
import ClickOutSideWrapper from "./ClickOutSideWrapper";
import { errorText, fieldBase, fieldError, labelBase } from "./fieldStyles";

interface DatePickerProps {
  value?: Date | null;
  onChange: (date: Date) => void;
  label?: string;
  error?: string;
  placeholder?: string;
  format?: string;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

/** Controlled — use with react-hook-form's <Controller>. */
const DatePicker = ({
  value, onChange, label, error, placeholder = "Select date", format = "DD MMM YYYY", minDate, maxDate, className,
}: DatePickerProps) => {
  const [open, setOpen] = useState(false);
  return (
    <ClickOutSideWrapper onClickOutside={() => setOpen(false)} className={classNames("relative", className)}>
      {label && <span className={labelBase}>{label}</span>}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={classNames(fieldBase, "flex items-center justify-between text-left", error && fieldError)}
      >
        <span className={value ? "" : "text-gray-400"}>{value ? dayjs(value).format(format) : placeholder}</span>
        <FiCalendar className="text-gray-400" />
      </button>
      {open && (
        <div className="absolute z-20 mt-1">
          <Calendar value={value} minDate={minDate} maxDate={maxDate} onChange={(d) => { onChange(d); setOpen(false); }} />
        </div>
      )}
      {error && <p className={errorText}>{error}</p>}
    </ClickOutSideWrapper>
  );
};

export default DatePicker;
