"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useContentStore } from "@/store/useContentStore";
import { useStatsStore } from "@/store/useStatsStore";
import { useUiStore } from "@/store/useUiStore";
import { buildWhatsappUrl } from "@/lib/utils";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function WhatsAppWidget() {
  const open = useUiStore((s) => s.whatsappOpen);
  const setOpen = useUiStore((s) => s.setWhatsappOpen);
  const [mounted, setMounted] = useState(false);
  const business = useContentStore((s) => s.content.business);
  const trackWhatsapp = useStatsStore((s) => s.trackWhatsapp);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const url = buildWhatsappUrl(business.whatsapp, business.whatsappMessage);

  return (
    <div className="fixed bottom-20 right-4 z-50 sm:bottom-6 sm:right-6">
      {open && (
        <div
          className="animate-fade-in-up mb-4 w-[300px] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-navy/10 sm:w-80"
          role="dialog"
          aria-label="WhatsApp sohbet penceresi"
        >
          <div className="flex items-center justify-between bg-green px-4 py-3.5">
            <div>
              <p className="font-heading text-sm font-bold text-white">{business.name}</p>
              <p className="flex items-center gap-1.5 text-xs text-white/90">
                <span className="h-2 w-2 rounded-full bg-white" />
                Çevrimiçi
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="rounded-full p-1 text-white/90 transition hover:bg-white/15"
            >
              <X size={18} />
            </button>
          </div>
          <div className="space-y-4 p-4">
            <div className="rounded-2xl rounded-tl-sm bg-green/10 px-4 py-3 text-sm leading-relaxed text-navy">
              Merhaba! Size nasıl yardımcı olabiliriz? Sorularınız için WhatsApp&apos;tan
              ulaşabilirsiniz. 🌸
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsapp()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-green px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-green-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp&apos;ta Yaz
            </a>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="WhatsApp ile iletişime geç"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green text-white shadow-xl shadow-green/30 transition hover:scale-105 hover:bg-green-dark active:scale-95"
      >
        {open ? <X size={26} /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}
