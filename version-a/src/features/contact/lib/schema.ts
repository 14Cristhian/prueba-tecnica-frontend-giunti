import { z } from "zod";

/**
 * Contrato del formulario de contacto. El mismo schema alimenta la validación
 * client-side y el tipo inferido del formulario, de modo que la UI y la forma
 * de los datos nunca puedan divergir.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Il nome deve contenere almeno 2 caratteri."),
  email: z
    .string()
    .trim()
    .min(1, "L'email è obbligatoria.")
    .email("Inserisci un indirizzo email valido."),
  message: z
    .string()
    .trim()
    .min(10, "Il messaggio deve contenere almeno 10 caratteri."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
