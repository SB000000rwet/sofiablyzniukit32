"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <h1>Сталася помилка!</h1>

      <p>{error.message}</p>

      <button onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </main>
  );
}