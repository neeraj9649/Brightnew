import { forwardRef, type InputHTMLAttributes } from "react";
import classNames from "classnames";
import { FiSearch } from "react-icons/fi";
import { fieldBase } from "./fieldStyles";

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(({ className, placeholder = "Search…", ...rest }, ref) => (
  <div className="relative">
    <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
    <input ref={ref} type="search" placeholder={placeholder} className={classNames(fieldBase, "pl-9", className)} {...rest} />
  </div>
));
SearchInput.displayName = "SearchInput";
export default SearchInput;
