import { defineMiddleware } from 'astro:middleware'

/**
 * Security header baseline (Master Ecosystem Report XM-5).
 *
 * Applied to every SSR response. tenant-site renders untrusted tenant branding
 * (slug, colors, image URLs) into HTML, so the framing/sniffing protections
 * matter here. X-Frame-Options is SAMEORIGIN rather than DENY to leave room for
 * same-origin embedding; a full CSP is deferred because Astro emits inline
 * styles and the tenant image/asset origins need enumerating + testing first.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next()
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  return response
})
