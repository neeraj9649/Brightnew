import { useState } from "react";
import classNames from "classnames";
import Alphabet from "./Alphabet";

interface ProfileImageProps {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}

/** Square-ish avatar with rounded corners; falls back to initials. */
const ProfileImage = ({ src, name, size = 48, className }: ProfileImageProps) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <Alphabet name={name} size={size} className={classNames("!rounded-lg", className)} />;
  return (
    <img
      src={src}
      alt={name ?? "Profile"}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className={classNames("rounded-lg object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
};

export default ProfileImage;
