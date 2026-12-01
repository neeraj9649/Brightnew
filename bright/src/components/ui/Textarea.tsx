import { forwardRef, useId, type TextareaHTMLAttributes } from "react";
import classNames from "classnames";
import { errorText, fieldBase, fieldError, labelBase } from "./fieldStyles";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  wrapperClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, className, wrapperClassName, rows = 4, ...rest }, ref) => {
    const autoId = useId();
    const fieldId = id ?? autoId;
    return (
      <div className={wrapperClassName}>
        {label && <label htmlFor={fieldId} className={labelBase}>{label}</label>}
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={!!error}
          className={classNames(fieldBase, "resize-y", error && fieldError, className)}
          {...rest}
        />
        {error && <p className={errorText}>{error}</p>}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";
export default Textarea;
