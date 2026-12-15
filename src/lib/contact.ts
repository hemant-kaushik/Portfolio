export const contactLimits = {
  name: 100,
  email: 200,
  messageMin: 10,
  message: 5000,
} as const;

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  /** Honeypot: real users never fill this in. */
  company?: string;
};

type ValidationResult =
  | { ok: true; data: Required<Omit<ContactInput, 'company'>>; isBot: boolean }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: unknown): ValidationResult {
  if (typeof input !== 'object' || input === null)
    return { ok: false, error: 'Invalid request.' };
  const raw = input as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  const name = str(raw.name).replace(/\s+/g, ' ');
  const email = str(raw.email);
  const message = str(raw.message);
  const isBot = str(raw.company).length > 0;

  if (!name || name.length > contactLimits.name)
    return { ok: false, error: 'Please enter your name.' };
  if (!EMAIL_RE.test(email) || email.length > contactLimits.email)
    return { ok: false, error: 'Please enter a valid email address.' };
  if (
    message.length < contactLimits.messageMin ||
    message.length > contactLimits.message
  )
    return {
      ok: false,
      error: `Message must be between ${contactLimits.messageMin} and ${contactLimits.message} characters.`,
    };

  return { ok: true, data: { name, email, message }, isBot };
}
