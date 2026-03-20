"use client";

import { Product } from "../../types";
import { useRouter } from "next/navigation";

export default function ProductCard({ product }: { product: Product }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/product/${product.id}`)}
    >
      <img src={product.thumbnail} alt={product.title} width="100%" />
      <h2>{product.title}</h2>
      <p>{product.category}</p>
      <p>{product.price}€</p>
    </div>
  );
}