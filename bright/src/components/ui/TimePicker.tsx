import { forwardRef, useId, type InputHTMLAttributes } from "react";
import classNames from "classnames";
import { errorText, fieldBase, fieldError, labelBase } from "./fieldStyles";

interface TimePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
}

const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(
  ({ label, error, id, className, wrapperClassName, ...rest }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
      <div className={wrapperClassName}>
        {label && <label htmlFor={fieldId} className={labelBase}>{label}</label>}
        <input ref={ref} id={fieldId} type="time" className={classNames(fieldBase, error && fieldError, className)} {...rest} />
        {error && <p className={errorText}>{error}</p>}
      </div>
    );
  },
);
TimePicker.displayName = "TimePicker";
export default TimePicker;
