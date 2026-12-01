import { forwardRef, useId, type InputHTMLAttributes } from "react";
import classNames from "classnames";

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({ label, id, className, ...rest }, ref) => {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <label htmlFor={fieldId} className={classNames("inline-flex cursor-pointer items-center gap-3", className)}>
      <span className="relative inline-flex">
        <input ref={ref} id={fieldId} type="checkbox" role="switch" className="peer sr-only" {...rest} />
        <span className="h-6 w-11 rounded-full bg-gray-300 transition-colors peer-checked:bg-blue peer-focus-visible:ring-2 peer-focus-visible:ring-blue/30 peer-disabled:opacity-50" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
      </span>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
});
Toggle.displayName = "Toggle";
export default Toggle;
