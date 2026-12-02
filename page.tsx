import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Ласкаво просимо до нашого магазину!</h1>

      <p>
        Тут ви можете переглянути каталог товарів
        та оформити замовлення.
      </p>

      <Link href="/catalog">
        Перейти до каталогу
      </Link>
    </main>
  );
}