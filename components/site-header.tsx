import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/40 bg-card/60 shadow-sm shadow-primary/5 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        <Link href="/" className="text-base font-semibold tracking-wide text-foreground/90">
          Flexibly
        </Link>
        <Link href="/help" className={cn(buttonVariants({ size: "sm" }))}>
          Help now
        </Link>
      </div>
    </header>
  );
}