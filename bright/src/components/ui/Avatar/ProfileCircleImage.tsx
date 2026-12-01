import classNames from "classnames";
import ProfileImage from "./ProfileImage";

interface ProfileCircleImageProps {
  src?: string | null;
  name?: string | null;
  size?: number;
  className?: string;
}

const ProfileCircleImage = ({ className, ...rest }: ProfileCircleImageProps) => (
  <ProfileImage {...rest} className={classNames("!rounded-full", className)} />
);

export default ProfileCircleImage;
