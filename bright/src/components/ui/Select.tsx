import { forwardRef, useId, type SelectHTMLAttributes } from "react";
import classNames from "classnames";
import { errorText, fieldBase, fieldError, labelBase } from "./fieldStyles";

export interface SelectOption {
  label: string;
  value: string | number;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  wrapperClassName?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, id, className, wrapperClassName, ...rest }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
      <div className={wrapperClassName}>
        {label && <label htmlFor={fieldId} className={labelBase}>{label}</label>}
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          className={classNames(fieldBase, error && fieldError, className)}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        {error && <p className={errorText}>{error}</p>}
      </div>
    );
  },
);
Select.displayName = "Select";
export default Select;
