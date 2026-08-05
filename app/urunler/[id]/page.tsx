import type { Metadata } from "next";
import { notFound } from "next/navigation";
import defaultContent from "@/data/content.json";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return defaultContent.products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = defaultContent.products.find((p) => p.id === id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = defaultContent.products.find((p) => p.id === id);

  if (!product) notFound();

  return <ProductDetailClient productId={id} />;
}
