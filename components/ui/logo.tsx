import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 font-semibold">
      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-foreground text-background">
        L
      </span>
      <span>Luma Canvas</span>
    </Link>
  );
}
