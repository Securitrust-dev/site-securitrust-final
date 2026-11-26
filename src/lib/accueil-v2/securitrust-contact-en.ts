import { z } from "zod/v3";
import { isOfficialOrigin } from "./securitrust-contact";

// Version anglaise du formulaire de l’accueil (/en) : mêmes règles, messages en anglais.
// La demande part vers le même /api/contact ; le besoin est transmis en anglais.

export const contactNeedsEn = ["I need to get certified", "Do NIS2 / DORA apply to us?", "I want to test my security", "I have a security questionnaire to complete", "I need a CISO"] as const;
export const contactSchemaEn = z.object({
  name: z.string().trim().min(1, "Please enter your full name.").max(100, "Your name is too long.").regex(/^[^\u0000-\u001f\u007f<>]+$/, "Please check your name."),
  email: z.string().trim().max(255, "Your email address is too long.").email("Please enter a valid email address."),
  phone: z.string().trim().max(30, "Your phone number is too long.").regex(/^[+\d ().-]*$/, "Please check your phone number."),
  need: z.enum(contactNeedsEn, { errorMap: () => ({ message: "Please choose your priority." }) }),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to the use of your contact details so that we can respond to your request." }) }),
  website: z.string().max(0, "Your request could not be sent."),
});
export type ContactInputEn = z.input<typeof contactSchemaEn>;

export async function sendContactEn(input: ContactInputEn, origin: string, token: string, request: typeof fetch = fetch) {
  const data = contactSchemaEn.parse(input);
  if (!isOfficialOrigin(origin)) throw new Error("This form only works on the SecuriTrust website. Your details have not been sent. Please call us or book a slot.");
  if (!token) throw new Error("Please complete the anti-spam check, then try again.");
  const response = await request("/api/contact", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: data.name, email: data.email, phone: data.phone, subject: "Demande de rappel sous 2h — Accueil (EN)", message: `Besoin (EN) : ${data.need}`, source: "Accueil anglais — formulaire Call me back", turnstileToken: token, consent: data.consent }),
  });
  if (!response.ok) throw new Error(response.status === 422 ? "Please use your business email address: personal or disposable addresses are not accepted." : "Your request could not be sent. Please try again or call us.");
  return response.json() as Promise<{ leadId?: string }>;
}