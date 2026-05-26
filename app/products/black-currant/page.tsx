import type { Metadata } from "next";
import { products } from "@/data/products";
import ProductDetailPage from "@/components/ProductDetailPage";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Black Currant — Twixy",
  description: "Bold berry flavor sealed inside the twist cap. Deep, tangy Black Currant with natural antioxidants. 200ml Twixy pre-mix water beverage.",
};

export default function BlackCurrantPage() {
  const product = products.find((p) => p.id === "black-currant");
  if (!product) return notFound();
  return <ProductDetailPage product={product} />;
}
