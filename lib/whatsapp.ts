/**
 * WhatsApp chat links. Each button opens a chat with Bluefish on WhatsApp
 * with a ready-written message the visitor can edit before sending.
 */

/** Country code + number, digits only (wa.me format). */
export const WHATSAPP_NUMBER = "919710405200";

export const whatsappMessages = {
  /** "Book a free consultation" buttons. */
  consultation: [
    "Hello Bluefish Consultancy,",
    "",
    "I would like to book a free consultation.",
    "",
    "Name: ",
    "Company: ",
    "City: ",
    "I need help with (PF / ESI / payroll / labour law): ",
    "Preferred day and time: ",
    "",
    "Thank you.",
  ].join("\n"),

  /** "Tell us about your case" on the PF claims section. */
  claim: [
    "Hello Bluefish Consultancy,",
    "",
    "My PF claim is stuck or rejected and I would like help.",
    "",
    "Name: ",
    "UAN: ",
    "What happened (rejection message or claim status): ",
    "",
    "Thank you.",
  ].join("\n"),

  /** "Let's chat" button in the header. */
  chat: [
    "Hi Bluefish team,",
    "",
    "I came across your website and have a question about PF / ESI / labour law compliance for my business. Could we have a quick chat?",
  ].join("\n"),
} as const;

export type WhatsappMessage = keyof typeof whatsappMessages;

/** https://wa.me link that opens a chat with the given message pre-filled. */
export function whatsappLink(message: WhatsappMessage): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages[message])}`;
}
