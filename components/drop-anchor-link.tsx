"use client";

import { useRouter } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "secondary" | "outline";
  children?: React.ReactNode;
};

export function DropAnchorLink({
  className,
  size = "default",
  variant = "default",
  children = "Drop anchor",
}: Props) {
  const router = useRouter();

  return (
    <button
      type="button"
      className={cn(buttonVariants({ size, variant }), className)}
      onClick={() => router.push(`/practice/anchor?run=${Date.now()}`)}
    >
      {children}
    </button>
  );
}