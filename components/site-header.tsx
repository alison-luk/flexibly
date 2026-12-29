import Link from "next/link";
import { DropAnchorLink } from "@/components/drop-anchor-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/40 bg-card/60 shadow-sm shadow-primary/5 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        <Link href="/" className="text-base font-semibold tracking-wide text-foreground/90">
          Flexibly
        </Link>
        <DropAnchorLink size="sm" />
      </div>
    </header>
  );
}