"use client";

import { useActionState } from "react";
import { submitOrder } from "../actions";

const initialState = {};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitOrder,
    initialState
  );

  return (
    <form action={formAction} noValidate>

      <div>
        <label htmlFor="fullName">Ваше ім'я:</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
        />
        {state.errors?.fullName && (
          <p>{state.errors.fullName}</p>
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
          <p>{state.errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="product">Назва товару:</label>
        <input
          type="text"
          id="product"
          name="product"
        />
        {state.errors?.product && (
          <p>{state.errors.product}</p>
        )}
      </div>

      <div>
        <label htmlFor="quantity">Кількість:</label>
        <input
          type="number"
          id="quantity"
          name="quantity"
          min="1"
        />
        {state.errors?.quantity && (
          <p>{state.errors.quantity}</p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Надсилання..." : "Оформити замовлення"}
      </button>

      {state.success && (
        <p>Замовлення успішно перевірено!</p>
      )}

    </form>
  );
}