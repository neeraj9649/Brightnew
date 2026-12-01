import { useEffect, useRef, type ReactNode } from "react";

interface ClickOutSideWrapperProps {
  onClickOutside: () => void;
  children: ReactNode;
  className?: string;
}

const ClickOutSideWrapper = ({ onClickOutside, children, className }: ClickOutSideWrapperProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClickOutside();
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [onClickOutside]);

  return <div ref={ref} className={className}>{children}</div>;
};

export default ClickOutSideWrapper;
