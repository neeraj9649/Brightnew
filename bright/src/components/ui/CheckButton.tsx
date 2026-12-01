import { forwardRef, type ButtonHTMLAttributes } from "react";
import classNames from "classnames";
import { FiCheck } from "react-icons/fi";

interface CheckButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

/** A pill-style toggle button that shows a check mark when selected. */
const CheckButton = forwardRef<HTMLButtonElement, CheckButtonProps>(
  ({ checked, onChange, label, className, children, ...rest }, ref) => (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={classNames(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors",
        checked ? "border-blue bg-blue/10 text-blue" : "border-gray-300 text-gray-700 hover:bg-gray-50",
        className,
      )}
      {...rest}
    >
      {checked && <FiCheck />}
      {label ?? children}
    </button>
  ),
);
CheckButton.displayName = "CheckButton";
export default CheckButton;
