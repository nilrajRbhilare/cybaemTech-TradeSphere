import VerifiedBadge from '../VerifiedBadge';

export default function VerifiedBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap">
      <VerifiedBadge type="verified" />
      <VerifiedBadge type="gold" />
      <VerifiedBadge type="premium" />
    </div>
  );
}
