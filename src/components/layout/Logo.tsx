import Image from "next/image";
import Link from "next/link";

/**
 * WinAura brand mark (transparent PNG for dark backgrounds).
 */
export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/logo-mark-dark.png"
      alt=""
      width={457}
      height={232}
      className={`object-contain ${className}`}
      aria-hidden
    />
  );
}

/**
 * Full WinAura Technologies brand lockup (transparent PNG for dark backgrounds).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="WinAura Technologies – home"
      className={`inline-flex items-center transition-opacity hover:opacity-90 ${className ?? ""}`}
    >
      <Image
        src="/logo-dark.png"
        alt="WinAura Technologies"
        width={723}
        height={445}
        priority
        className="h-10 w-auto object-contain sm:h-11"
      />
    </Link>
  );
}
