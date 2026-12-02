"use client";

import { useActionState } from "react";
import { submitConsultation } from "./actions";
import type { ConsultationState } from "./schema";

const initialState: ConsultationState = {};

export default function ConsultationForm() {
  const [state, formAction, isPending] = useActionState(
    submitConsultation,
    initialState
  );

  return (
    <form action={formAction} noValidate>

      <div>
        <label htmlFor="fullName">ПІБ студента:</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
        />
        {state.errors?.fullName && (
          <p>{state.errors.fullName[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="email">Електронна пошта:</label>
        <input
          type="email"
          id="email"
          name="email"
        />
        {state.errors?.email && (
          <p>{state.errors.email[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="topic">Тема консультації:</label>
        <select id="topic" name="topic" defaultValue="">
          <option value="" disabled>Оберіть тему</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="Next.js">Next.js</option>
        </select>
        {state.errors?.topic && (
          <p>{state.errors.topic[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="details">Запитання до викладача:</label>
        <textarea
          id="details"
          name="details"
          rows={5}
        />
        {state.errors?.details && (
          <p>{state.errors.details[0]}</p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Надсилання..." : "Надіслати запит"}
      </button>

      {state.success && (
        <p>Запит на консультацію перевірено!</p>
      )}

    </form>
  );
}