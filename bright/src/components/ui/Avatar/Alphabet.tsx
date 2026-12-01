import classNames from "classnames";

interface AlphabetProps {
  name?: string | null;
  size?: number;
  className?: string;
}

const initials = (name?: string | null) =>
  (name ?? "?").trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("") || "?";

const Alphabet = ({ name, size = 40, className }: AlphabetProps) => (
  <span
    className={classNames("inline-flex items-center justify-center rounded-full bg-primary-color font-semibold text-white", className)}
    style={{ width: size, height: size, fontSize: size * 0.4 }}
    aria-label={name ?? undefined}
  >
    {initials(name)}
  </span>
);

export default Alphabet;
