import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(async (context, next) => {
  const pathname = new URL(context.request.url).pathname

  if (
    pathname.startsWith('/table/') ||
    pathname.startsWith('/pay/') ||
    pathname.startsWith('/track/') ||
    pathname.startsWith('/redsys-return') ||
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/products/')
  ) {
    const targetUrl = new URL(context.request.url)
    targetUrl.protocol = 'https:'
    targetUrl.host = 'clients-60p.pages.dev'

    const upstreamRes = await fetch(targetUrl.toString(), {
      method: context.request.method,
      headers: {
        'user-agent': context.request.headers.get('user-agent') ?? '',
        'accept': context.request.headers.get('accept') ?? '*/*',
      },
    })

    const headers = new Headers(upstreamRes.headers)
    if (pathname.startsWith('/assets/')) {
      headers.set('cache-control', 'public, max-age=31536000, immutable')
    }

    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      headers,
    })
  }

  return next()
})
