"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product } from "@/types";
import { getProductById } from "@/lib/api/products";

export default function Page() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    getProductById(id as string)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <div className="detail">
      <a href="/">← Volver</a>

      {error && <p>{error}</p>}

      {product && (
        <>
          <h1>{product.title}</h1>

          <img src={product.thumbnail} alt={product.title} />

          <div className="gallery">
            {product.images.map((img) => (
              <img key={img} src={img} />
            ))}
          </div>

          <p>{product.description}</p>
          <p>Precio: {product.price}€</p>
          <p>Stock: {product.stock}</p>
          <p>Rating: {product.rating}</p>
        </>
      )}
    </div>
  );
}