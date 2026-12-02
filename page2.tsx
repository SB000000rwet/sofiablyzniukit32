import Filter from "../components/Filter";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

async function getProducts(): Promise<Product[]> {
  const response = await fetch(
    "https://dummyjson.com/products?limit=20"
  );

  if (!response.ok) {
    throw new Error("Не вдалося завантажити товари");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
}

export default async function CatalogPage() {
  const products = await getProducts();

  return (
    <main>
      <h1>Каталог товарів</h1>

      <Filter products={products} />
    </main>
  );
}