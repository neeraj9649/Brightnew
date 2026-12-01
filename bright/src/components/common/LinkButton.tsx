import { Link, type LinkProps } from "react-router-dom";
import classNames from "classnames";

interface LinkButtonProps extends LinkProps {
  variant?: "gold" | "glass";
}

const variants = {
  gold: "bg-gold text-navy shadow-lg shadow-gold/30 hover:bg-[#f7b54e]",
  glass: "border border-white/60 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
};

/** Router link styled as a pill CTA button. */
const LinkButton = ({ variant = "gold", className, children, ...rest }: LinkButtonProps) => (
  <Link
    className={classNames(
      "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-base",
      variants[variant],
      className,
    )}
    {...rest}
  >
    {children}
  </Link>
);

export default LinkButton;
