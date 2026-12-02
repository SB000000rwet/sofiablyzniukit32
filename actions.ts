"use server";

export type FormState = {
  errors?: {
    fullName?: string;
    email?: string;
    product?: string;
    quantity?: string;
  };
  success?: boolean;
};

export async function submitOrder(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const fullName = formData.get("fullName")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const product = formData.get("product")?.toString().trim() ?? "";
  const quantity = formData.get("quantity")?.toString().trim() ?? "";

  const errors: FormState["errors"] = {};

  if (fullName.length < 2) {
    errors.fullName = "Введіть коректне ім'я";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Введіть правильну електронну пошту";
  }

  if (product.length < 2) {
    errors.product = "Введіть назву товару";
  }

  if (!/^[1-9]\d*$/.test(quantity)) {
    errors.quantity = "Кількість має бути цілим числом більше нуля";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  return { success: true };
}