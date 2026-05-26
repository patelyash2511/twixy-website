import type { Metadata } from "next";
import { products } from "@/data/products";
import ProductsClientPage from "./ProductsClientPage";

export const metadata: Metadata = {
  title: "Products — Twixy Flavors",
  description: "Explore Twixy's bold flavors — Black Currant and Aam Panna. Pre-mix water beverages with flavor locked in the cap.",
};

export default function ProductsPage() {
  return <ProductsClientPage products={products} />;
}
