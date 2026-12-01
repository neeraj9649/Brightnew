import { forwardRef, useId, type InputHTMLAttributes } from "react";
import classNames from "classnames";
import { errorText, fieldBase, fieldError, labelBase } from "./fieldStyles";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className, wrapperClassName, ...rest }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className={wrapperClassName}>
        {label && <label htmlFor={inputId} className={labelBase}>{label}</label>}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={classNames(fieldBase, error && fieldError, className)}
          {...rest}
        />
        {error && <p className={errorText}>{error}</p>}
      </div>
    );
  },
);
Input.displayName = "Input";
export default Input;
