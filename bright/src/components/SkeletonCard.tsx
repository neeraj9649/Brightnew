import classNames from "classnames";

const SkeletonCard = ({ className }: { className?: string }) => (
  <div className={classNames("animate-pulse rounded-lg border border-gray-100 p-4", className)}>
    <div className="mb-4 h-32 rounded bg-gray-200" />
    <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />
    <div className="h-4 w-1/2 rounded bg-gray-200" />
  </div>
);

export default SkeletonCard;
