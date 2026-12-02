"use server";

import { consultationSchema } from "./schema";
import type { ConsultationState } from "./schema";

export async function submitConsultation(
  prevState: ConsultationState,
  formData: FormData
): Promise<ConsultationState> {

  const data = {
    fullName: formData.get("fullName")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    topic: formData.get("topic")?.toString() ?? "",
    details: formData.get("details")?.toString() ?? "",
  };

  const result = consultationSchema.safeParse(data);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      success: false,
    };
  }

  return {
    success: true,
  };
}