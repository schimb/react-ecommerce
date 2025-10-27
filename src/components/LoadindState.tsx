import { SkeletonCard } from "./SkeletonCard";

export function LoadingState() {
  return (
    <div className="product-grid">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  );
}
