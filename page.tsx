import ConsultationForm from "./ConsultationForm";

export default function ConsultationPage() {
  return (
    <main>
      <h1>Реєстрація на консультацію викладача</h1>

      <p>
        Заповніть форму, щоб перевірити свій запит
        на консультацію.
      </p>

      <ConsultationForm />
    </main>
  );
}