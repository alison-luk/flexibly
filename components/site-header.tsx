import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border/70 bg-gradient-to-r from-background/90 via-card/85 to-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-card/75">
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