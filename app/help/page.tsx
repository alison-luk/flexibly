import { redirect } from "next/navigation";

/** Legacy Help hub — anchor is one tap from home and header. */
export default function HelpPage() {
  redirect("/practice/anchor");
}