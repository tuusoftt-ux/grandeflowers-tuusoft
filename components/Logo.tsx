import Link from "next/link";
import { Flower2 } from "lucide-react";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red text-white">
        <Flower2 className="h-5 w-5" strokeWidth={2.2} />
      </span>
      <span
        className={`font-heading text-lg font-extrabold tracking-tight leading-none ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        GRANDE
        <span className="text-red"> FLOWERS</span>
      </span>
    </Link>
  );
}
