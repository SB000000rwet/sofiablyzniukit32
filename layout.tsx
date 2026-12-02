import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>
        <header>
          <h2>Мій інтернет-магазин</h2>

          <nav>
            <Link href="/">Головна</Link>{" | "}
            <Link href="/catalog">Каталог</Link>{" | "}
            <Link href="/form">Замовлення</Link>
          </nav>
        </header>

        <hr />

        {children}

        <hr />

        <footer>
          <p>Навчальний інтернет-магазин DummyJSON</p>
        </footer>
      </body>
    </html>
  );
}