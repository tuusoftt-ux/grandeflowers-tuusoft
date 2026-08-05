"use client";

import { CheckCircle2 } from "lucide-react";

export default function Toast({ message, show }: { message: string; show: boolean }) {
  if (!show) return null;

  return (
    <div className="animate-fade-in-up fixed bottom-6 right-6 z-[70] flex items-center gap-2.5 rounded-xl bg-green px-5 py-3.5 text-sm font-semibold text-white shadow-xl">
      <CheckCircle2 size={18} />
      {message}
    </div>
  );
}
