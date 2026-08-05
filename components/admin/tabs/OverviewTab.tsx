"use client";

import { Eye, Phone, MessageCircle, Layers } from "lucide-react";
import { useStatsStore } from "@/store/useStatsStore";
import { useContentStore } from "@/store/useContentStore";

const DAY_LABELS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

function KpiCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Eye;
  label: string;
  value: number | string;
}) {
  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-5">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red/10 text-red">
        <Icon size={20} />
      </span>
      <p className="mt-4 font-heading text-3xl font-extrabold text-navy">{value}</p>
      <p className="mt-1 text-xs font-medium text-navy/50">{label}</p>
    </div>
  );
}

export default function OverviewTab() {
  const { pageViews, whatsappClicks, callClicks, weeklyViews } = useStatsStore();
  const { products, reviews } = useContentStore((s) => s.content);
  const maxWeekly = Math.max(...weeklyViews, 1);

  const topContent = [...products]
    .sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard icon={Eye} label="Tahmini Ziyaretçi (bu oturum)" value={pageViews} />
        <KpiCard icon={MessageCircle} label="WhatsApp Tıklamaları" value={whatsappClicks} />
        <KpiCard icon={Phone} label="Doğrudan Aramalar" value={callClicks} />
        <KpiCard icon={Layers} label="Aktif İçerik Sayısı" value={products.length + reviews.length} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-navy/10 bg-white p-6">
          <h3 className="font-heading text-sm font-bold text-navy">Haftalık Ziyaretçi Dağılımı</h3>
          <div className="mt-5 space-y-3.5">
            {weeklyViews.map((count, i) => (
              <div key={DAY_LABELS[i]}>
                <div className="mb-1 flex items-center justify-between text-xs text-navy/60">
                  <span>{DAY_LABELS[i]}</span>
                  <span className="font-semibold text-navy">{count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-navy/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green to-green-dark transition-all"
                    style={{ width: `${(count / maxWeekly) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-navy/10 bg-white p-6">
          <h3 className="font-heading text-sm font-bold text-navy">En Çok İlgi Gören İçerikler</h3>
          <div className="mt-5 space-y-4">
            {topContent.map((product, i) => (
              <div key={product.id}>
                <div className="mb-1 flex items-center justify-between text-xs text-navy/60">
                  <span className="line-clamp-1 text-navy/80">{product.name}</span>
                  <span className="font-semibold text-navy">{topContent.length - i}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-navy/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red to-red-dark"
                    style={{ width: `${((topContent.length - i) / topContent.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
