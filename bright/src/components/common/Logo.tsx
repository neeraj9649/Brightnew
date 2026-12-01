import { Link } from "react-router-dom";
import classNames from "classnames";
import BrightWingsLogo from "../../assets/BrightLogoFull.webp";

interface LogoProps {
  className?: string;
  markClassName?: string;
}

const Logo = ({ className, markClassName = "h-15 sm:h-17" }: LogoProps) => (
  <Link to="/" aria-label="Bright Wings home, Your Journey | Our Wings" className={classNames("inline-flex min-w-0 flex-col items-start", className)}>
    <img src={BrightWingsLogo} alt="" className={classNames("block w-auto max-w-full object-contain", markClassName)} />
  </Link>
);

export default Logo;
