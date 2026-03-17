import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return new Response(
        JSON.stringify({ error: 'Content-Type must be application/json' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const body = await request.json();

    // useMock is set server-side (env not available in client bundle)
    // Always false in prod/Vercel regardless of env variable
    const isProduction =
      import.meta.env.MODE === 'production' || !!process.env.VERCEL;

    const raw = import.meta.env.USE_MOCK;
    const useMock =
      !isProduction &&
      (typeof raw === 'string'
        ? !/^(false|0|off)$/i.test(String(raw).trim())
        : true);
        
    console.log('useMock', useMock, raw);
    body.options = body.options ?? {};
    body.options.useMock = useMock;

    const response = await fetch(`${import.meta.env.DIAGRAM_APP_BASE_URL}/api/v2/diagrams/generate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${import.meta.env.DIAGRAM_APP_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    // Forward rate limit headers to the browser (so DevTools can verify limiting works)
    const forwardedHeaders = new Headers();
    forwardedHeaders.set('Content-Type', 'application/json');

    const passthroughHeaderNames = [
      'x-ratelimit-limit',
      'x-ratelimit-remaining',
      'x-ratelimit-reset',
      'retry-after',
      'x-browser-fingerprint-received',
    ];

    for (const name of passthroughHeaderNames) {
      const value = response.headers.get(name);
      if (value) forwardedHeaders.set(name, value);
    }

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: forwardedHeaders,
    });
  } catch (error) {
    console.error('Error generating diagram:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Failed to generate diagram' 
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
};
