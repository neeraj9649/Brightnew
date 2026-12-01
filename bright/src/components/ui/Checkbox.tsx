import { forwardRef, useId, type InputHTMLAttributes } from "react";
import classNames from "classnames";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ label, id, className, ...rest }, ref) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <label htmlFor={fieldId} className={classNames("inline-flex cursor-pointer items-center gap-2 text-sm", className)}>
      <input
        ref={ref}
        id={fieldId}
        type="checkbox"
        className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-blue"
        {...rest}
      />
      {label && <span className="text-gray-700">{label}</span>}
    </label>
  );
});
Checkbox.displayName = "Checkbox";
export default Checkbox;
