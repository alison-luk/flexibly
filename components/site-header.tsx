import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Flexibly
        </Link>
        <Link href="/help" className={cn(buttonVariants({ size: "sm" }))}>
          Help now
        </Link>
      </div>
    </header>
  );
}