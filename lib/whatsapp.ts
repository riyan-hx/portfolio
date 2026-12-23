import { site } from '@/content/site'
import { messages } from '@/content/messages'

export const LIMIT = 200

export const clean = (typed: string, limit = LIMIT) =>
  // Array.from keeps emoji whole when the text is cut.
  Array.from(typed.trim().replace(/\s+/g, ' ')).slice(0, limit).join('')

export const wa = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const testMessage = (typed: string, branding = false) => {
  const text = clean(typed)
  if (branding) return text ? messages.brandingTyped(text) : messages.branding
  return text ? messages.testTyped(text) : messages.test
}
