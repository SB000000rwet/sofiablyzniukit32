import { z } from "zod";

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "ПІБ має містити не менше 2 символів"),

  email: z
    .string()
    .trim()
    .email("Введіть коректну адресу електронної пошти"),

  topic: z.enum(["HTML", "CSS", "Next.js"], {
    error: "Оберіть тему консультації",
  }),

  details: z
    .string()
    .trim()
    .min(10, "Запитання має містити не менше 10 символів"),
});

export type ConsultationState = {
  errors?: {
    fullName?: string[];
    email?: string[];
    topic?: string[];
    details?: string[];
  };
  success?: boolean;
};