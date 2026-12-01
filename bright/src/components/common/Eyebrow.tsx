import classNames from "classnames";

interface EyebrowProps {
  children: React.ReactNode;
  tone?: "light" | "gold";
  align?: "center" | "left";
  className?: string;
}

/** Small uppercase label flanked by thin rules: "—— OUR SERVICES ——" */
const Eyebrow = ({ children, tone = "gold", align = "center", className }: EyebrowProps) => {
  const line = tone === "gold" ? "bg-[#e9b664]" : "bg-white/50";
  return (
    <p
      className={classNames(
        "flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] sm:text-[15px]",
        align === "center" ? "justify-center" : "justify-start",
        tone === "gold" ? "text-[#e09b2d]" : "text-white/85",
        className,
      )}
    >
      {align === "center" && <span className={classNames("h-px w-10 sm:w-20", line)} aria-hidden />}
      {children}
      <span className={classNames("h-px", align === "center" ? "w-10 sm:w-20" : "w-12", line)} aria-hidden />
    </p>
  );
};

export default Eyebrow;
