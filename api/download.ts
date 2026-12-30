/**
 * Vercel Serverless Function (Fluid Compute / Web Standard API)
 * Route: /api/download
 *
 * Streams TAHADI.apk directly from the verified GitHub Releases asset
 * over the site's own origin without buffering the entire file in memory.
 *
 * Note on Vercel limits:
 * - Standard non-streamed responses cap at 4.5 MB, whereas streamed
 *   Web Standard ReadableStream responses are exempt from the 4.5 MB cap.
 * - Hobby plan maxDuration is capped at 300s (configured in vercel.json).
 */

const APK_SOURCE_URL =
  'https://github.com/minou000/tahadi_web/releases/download/v1.0.0/TAHADI.apk';
const APK_FILE_NAME = 'TAHADI.apk';
const APK_CONTENT_TYPE = 'application/vnd.android.package-archive';
const CONNECT_TIMEOUT_MS = 20_000;

function errorResponse(status: number, message: string, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function buildDownloadHeaders(upstreamHeaders: Headers, isPartial: boolean): Headers {
  const headers = new Headers();
  headers.set('Content-Type', APK_CONTENT_TYPE);
  headers.set('Content-Disposition', `attachment; filename="${APK_FILE_NAME}"`);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');

  const contentLength = upstreamHeaders.get('content-length');
  if (contentLength && /^\d+$/.test(contentLength)) {
    headers.set('Content-Length', contentLength);
  }

  if (isPartial) {
    const contentRange = upstreamHeaders.get('content-range');
    if (contentRange) {
      headers.set('Content-Range', contentRange);
    }
  }

  return headers;
}

async function handleDownload(request: Request): Promise<Response> {
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    return errorResponse(405, 'Method not allowed.', { Allow: 'GET, HEAD' });
  }

  // Forward Range header safely so Android/desktop browsers can resume large downloads
  const upstreamRequestHeaders = new Headers({
    'User-Agent': 'TAHADI-Website-Download/1.0',
  });
  const rangeHeader = request.headers.get('range');
  if (method === 'GET' && rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader.trim())) {
    upstreamRequestHeaders.set('Range', rangeHeader.trim());
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CONNECT_TIMEOUT_MS);

  const onClientAbort = () => controller.abort();
  if (request.signal.aborted) {
    clearTimeout(timeoutId);
    return errorResponse(499, 'تم إلغاء طلب التحميل.');
  }
  request.signal.addEventListener('abort', onClientAbort, { once: true });

  let upstream: Response;
  try {
    upstream = await fetch(APK_SOURCE_URL, {
      method,
      headers: upstreamRequestHeaders,
      redirect: 'follow',
      signal: controller.signal,
    });
  } catch (error) {
    clearTimeout(timeoutId);
    request.signal.removeEventListener('abort', onClientAbort);

    if (error instanceof Error && error.name === 'AbortError') {
      return errorResponse(504, 'انتهت مهلة الاتصال بمصدر الملف. يرجى المحاولة مجدداً.');
    }
    return errorResponse(502, 'تعذر الاتصال بمصدر ملف التطبيق حالياً. يرجى المحاولة لاحقاً.');
  }

  // Connection and headers received; clear connect timeout so long streams can finish
  clearTimeout(timeoutId);

  if (!upstream.ok && upstream.status !== 206) {
    request.signal.removeEventListener('abort', onClientAbort);
    try {
      await upstream.body?.cancel();
    } catch {
      // Ignore cancel errors
    }

    if (upstream.status === 404) {
      return errorResponse(404, 'ملف التطبيق غير متوفر حالياً.');
    }
    if (upstream.status === 416) {
      return errorResponse(416, 'نطاق التحميل المطلوب غير صالح.');
    }
    return errorResponse(502, 'تعذر جلب ملف التطبيق من المصدر. يرجى المحاولة لاحقاً.');
  }

  const upstreamContentType = (upstream.headers.get('content-type') || '').toLowerCase();
  if (upstreamContentType.includes('text/html')) {
    request.signal.removeEventListener('abort', onClientAbort);
    try {
      await upstream.body?.cancel();
    } catch {
      // Ignore cancel errors
    }
    return errorResponse(502, 'استجابة غير متوقعة من مصدر الملف.');
  }

  const isPartial = upstream.status === 206;
  const responseHeaders = buildDownloadHeaders(upstream.headers, isPartial);

  if (method === 'HEAD') {
    request.signal.removeEventListener('abort', onClientAbort);
    return new Response(null, {
      status: isPartial ? 206 : 200,
      headers: responseHeaders,
    });
  }

  if (!upstream.body) {
    request.signal.removeEventListener('abort', onClientAbort);
    return errorResponse(502, 'ملف التطبيق فارغ أو غير متاح للبث حالياً.');
  }

  // Stream chunks straight through without buffering the 57.2 MB APK in memory
  return new Response(upstream.body, {
    status: isPartial ? 206 : 200,
    headers: responseHeaders,
  });
}

export async function GET(request: Request): Promise<Response> {
  return handleDownload(request);
}

export async function HEAD(request: Request): Promise<Response> {
  return handleDownload(request);
}
