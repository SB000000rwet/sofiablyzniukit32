"use client";

import { useState } from "react";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

export default function Filter({
  products,
}: {
  products: Product[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section>
      <h2>Пошук товарів</h2>

      <input
        type="text"
        placeholder="Введіть назву товару..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">Усі категорії</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <h2>Товари ({filteredProducts.length})</h2>

      <div>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article key={product.id}>
              <img
                src={product.thumbnail}
                alt={product.title}
                width="150"
              />

              <h3>{product.title}</h3>

              <p>{product.description}</p>

              <p>Категорія: {product.category}</p>

              <strong>{product.price} $</strong>
            </article>
          ))
        ) : (
          <p>Товарів не знайдено.</p>
        )}
      </div>
    </section>
  );
}