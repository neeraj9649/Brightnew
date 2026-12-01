import { useState, type ImgHTMLAttributes } from "react";
import classNames from "classnames";

interface ImageWithSkeletonProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

const ImageWithSkeleton = ({ wrapperClassName, className, onLoad, ...rest }: ImageWithSkeletonProps) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={classNames("relative overflow-hidden", wrapperClassName)}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gray-200" />}
      <img
        {...rest}
        className={classNames("transition-opacity duration-300", loaded ? "opacity-100" : "opacity-0", className)}
        onLoad={(e) => { setLoaded(true); onLoad?.(e); }}
      />
    </div>
  );
};

export default ImageWithSkeleton;
