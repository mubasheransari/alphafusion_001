import Link from "next/link";

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2.5">
      <span className="orb-wrap">
        <span className="orb" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-white">Alpha Fusion</span>
    </Link>
  );
}
