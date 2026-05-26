import type { Metadata } from "next";
import { products } from "@/data/products";
import ProductDetailPage from "@/components/ProductDetailPage";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Aam Panna — Twixy",
  description: "Classic raw mango Aam Panna flavor sealed inside the twist cap. The taste of an Indian summer in a 200ml Twixy bottle.",
};

export default function AamPannaPage() {
  const product = products.find((p) => p.id === "aam-panna");
  if (!product) return notFound();
  return <ProductDetailPage product={product} />;
}
