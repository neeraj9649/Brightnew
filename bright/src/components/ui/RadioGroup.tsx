import { forwardRef, type InputHTMLAttributes } from "react";
import classNames from "classnames";
import type { SelectOption } from "./Select";
import { errorText, labelBase } from "./fieldStyles";

interface RadioGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  name: string;
  options: SelectOption[];
  label?: string;
  error?: string;
  direction?: "row" | "column";
}

/** Spread react-hook-form's `register(name)` onto this; ref is forwarded to every radio. */
const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(
  ({ name, options, label, error, direction = "row", className, ...rest }, ref) => (
    <fieldset className={className}>
      {label && <legend className={labelBase}>{label}</legend>}
      <div className={classNames("flex gap-4", direction === "column" && "flex-col gap-2")}>
        {options.map((o) => (
          <label key={o.value} className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
            <input ref={ref} type="radio" name={name} value={o.value} className="accent-blue" {...rest} />
            {o.label}
          </label>
        ))}
      </div>
      {error && <p className={errorText}>{error}</p>}
    </fieldset>
  ),
);
RadioGroup.displayName = "RadioGroup";
export default RadioGroup;
