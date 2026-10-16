import { NextRequest, NextResponse } from 'next/server'

// Route Handler chạy trên Node runtime để xử lý stream và Set-Cookie ổn định.
export const runtime = 'nodejs'
// Không cache: mọi request phải được chuyển tiếp tươi tới backend.
export const dynamic = 'force-dynamic'

// Chỉ cho phép chuyển tiếp tới backend cố định (không phải open proxy).
const BACKEND_URL = (process.env.SERVER_BASE_URL || 'http://localhost:8000/api').replace(/\/+$/, '')

// Header hop-by-hop: không được chuyển tiếp qua proxy.
const HOP_BY_HOP_HEADERS = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
])

// Header của browser không gửi lên backend (gây sai lệch / backend tự tính lại).
// - host/content-length: fetch tự tính lại
// - accept-encoding: để backend trả bản không nén, tránh lệch content-encoding
// - origin/referer: tránh bị CORS middleware của backend chặn nhầm (đây là request server-to-server)
const REQUEST_BLOCKLIST = new Set([
  ...HOP_BY_HOP_HEADERS,
  'host',
  'content-length',
  'accept-encoding',
  'origin',
  'referer',
])

// Header của backend không đưa về browser (set-cookie xử lý riêng).
const RESPONSE_BLOCKLIST = new Set([
  ...HOP_BY_HOP_HEADERS,
  'content-encoding',
  'content-length',
  'set-cookie',
])

/**
 * Loại bỏ thuộc tính Domain khỏi Set-Cookie để cookie bind về đúng domain frontend
 * (giữ nguyên Path, Secure, HttpOnly, SameSite, Max-Age/Expires của backend).
 */
function sanitizeSetCookie(cookie: string): string {
  return cookie
    .split(';')
    .filter((part) => part.trim().split('=')[0]?.trim().toLowerCase() !== 'domain')
    .join(';')
}

function buildTargetUrl(request: NextRequest, segments: string[]): string {
  const pathname = segments.map((segment) => encodeURIComponent(segment)).join('/')
  return `${BACKEND_URL}/${pathname}${request.nextUrl.search}`
}

function buildRequestHeaders(request: NextRequest): Headers {
  const headers = new Headers()

  request.headers.forEach((value, key) => {
    const lower = key.toLowerCase()
    if (REQUEST_BLOCKLIST.has(lower)) return
    if (lower.startsWith('sec-')) return
    headers.set(key, value)
  })

  return headers
}

async function proxyRequest(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  const { path } = await context.params
  const segments = (path ?? []).filter(Boolean)

  // Chặn path traversal (. / ..) để không phá vỡ giới hạn backend.
  if (segments.some((segment) => segment === '.' || segment === '..')) {
    return NextResponse.json({ success: false, message: 'Đường dẫn không hợp lệ' }, { status: 400 })
  }

  const init: RequestInit & { duplex?: 'half' } = {
    method: request.method,
    headers: buildRequestHeaders(request),
    redirect: 'manual',
    cache: 'no-store',
  }

  const hasBody = request.method !== 'GET' && request.method !== 'HEAD'
  if (hasBody && request.body) {
    init.body = request.body
    init.duplex = 'half'
  }

  let upstream: Response
  try {
    upstream = await fetch(buildTargetUrl(request, segments), init)
  } catch {
    return NextResponse.json(
      { success: false, message: 'Không thể kết nối tới máy chủ' },
      { status: 502 },
    )
  }

  const responseHeaders = new Headers()
  upstream.headers.forEach((value, key) => {
    if (RESPONSE_BLOCKLIST.has(key.toLowerCase())) return
    responseHeaders.append(key, value)
  })

  // Chuyển tiếp toàn bộ Set-Cookie (không làm mất access/refresh token).
  const setCookies =
    typeof upstream.headers.getSetCookie === 'function'
      ? upstream.headers.getSetCookie()
      : [upstream.headers.get('set-cookie')].filter(Boolean) as string[]

  for (const cookie of setCookies) {
    responseHeaders.append('set-cookie', sanitizeSetCookie(cookie))
  }

  return new NextResponse(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  })
}

export async function GET(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, context)
}

export async function POST(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, context)
}

export async function PUT(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, context)
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, context)
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  return proxyRequest(request, context)
}
