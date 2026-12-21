export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
}

/**
 * Delivery endpoint for the contact form. Set VITE_CONTACT_ENDPOINT to any
 * service that accepts a JSON POST (Formspree, a serverless function, your own
 * API…). Until it is configured, submissions fail honestly instead of
 * pretending to succeed.
 */
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

export const deliveryEnabled = Boolean(endpoint)

export class ContactNotConfiguredError extends Error {}

export async function sendContactMessage(payload: ContactPayload) {
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 900))
    throw new ContactNotConfiguredError(
      "This form isn't connected to a delivery service yet, so your message wasn't sent.",
    )
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Delivery failed (status ${res.status}). Please try again or email me directly.`)
}
