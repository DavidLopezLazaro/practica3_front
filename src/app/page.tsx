"use client";

import "./page.css";
import { useEffect, useState } from "react";
import { Product } from "@/types";
import { getAllProducts } from "@/lib/api/products";
import ProductCard from "@/components/product/ProductCard";
import ResultsCount from "@/components/ResultsCount";

const Home = () => {
  const [search, setSearch] = useState("");
  const [inputName, setInputName] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [miError, setError] = useState("");

  const borrarFiltros = () => {
    setInputName("");
    setSearch("");
  };

  useEffect(() => {
    getAllProducts()
      .then((res) => {
        setProducts(res.data.products);
        setError("");
      })
      .catch((e) => {
        setError(`Error cargando los datos: ${e.message ?? e}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((x) =>
    x.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mainContainer">
      <h1 className="tituloPrincipal">Página de Productos</h1>

      <form
        className="buscador"
        onSubmit={(e) => {
          e.preventDefault();
          setSearch(inputName);
        }}
      >
        <label>Nombre:</label>

        <input
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
        />

        {search && (
          <button type="button" onClick={borrarFiltros}>
            Borrar filtros
          </button>
        )}

        <ResultsCount count={filteredProducts.length} />
      </form>

      <div className="botones">
        <button onClick={() => setSearch(inputName)}>Buscar</button>
      </div>

      {loading && <h1>Loading...</h1>}
      {miError && <h2>{miError}</h2>}

      <div className="characterContainer">
        {filteredProducts.map((e) => (
          <ProductCard key={e.id} product={e} />
        ))}
      </div>
    </div>
  );
};

export default Home;