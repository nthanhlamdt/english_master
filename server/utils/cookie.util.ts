import { Response } from 'express'

const normalizeOrigin = (value?: string) =>
  value
    ?.trim()
    .replace(/^['"`]+|['"`]+$/g, '')
    .replace(/\/$/, '')
    .trim()

const getCookieDomain = (): string | undefined => {
  if (process.env.NODE_ENV !== 'production') return undefined

  const raw =
    process.env.COOKIE_DOMAIN || process.env.CLIENT_BASE_URL || process.env.ADMIN_BASE_URL || ''

  const normalized = normalizeOrigin(raw)
  if (!normalized) return undefined

  try {
    const hostname = new URL(normalized).hostname.toLowerCase()
    if (hostname === 'localhost' || hostname === '127.0.0.1') return undefined
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) return undefined

    const base = hostname.startsWith('www.') ? hostname.slice(4) : hostname
    return base.startsWith('.') ? base : `.${base}`
  } catch {
    const host = normalized
      .replace(/^https?:\/\//, '')
      .split('/')[0]
      .toLowerCase()
    if (!host || host === 'localhost' || host === '127.0.0.1') return undefined
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return undefined
    const base = host.startsWith('www.') ? host.slice(4) : host
    return base.startsWith('.') ? base : `.${base}`
  }
}

const getSameSite = () => {
  if (process.env.NODE_ENV === 'production') return 'none' as const
  return 'lax' as const
}

export class CookieUtil {
  // Đặt Access Token vào cookie
  static setAccessTokenCookie(res: Response, token: string, role: 'admin' | 'user' | 'content') {
    res.cookie(`access_token_${role}`, token, {
      httpOnly: true, // Không thể truy cập từ client (chống XSS)
      secure: process.env.NODE_ENV === 'production', // Chỉ gửi qua HTTPS ở production
      sameSite: getSameSite(),
      domain: getCookieDomain(),
      maxAge: (process.env.JWT_EXPIRES_IN as unknown as number) * 60 * 1000 || 30 * 60 * 1000, //Hết hạn sau 30 phút
      path: '/', // Áp dụng cho tất cả đường dẫn
    })
  }

  // Đặt refresh token vào cookie
  static setRefreshTokenCookie(res: Response, token: string, role: 'admin' | 'user' | 'content') {
    res.cookie(`refresh_token_${role}`, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: getSameSite(),
      domain: getCookieDomain(),
      maxAge:
        (process.env.JWT_REFRESH_EXPIRES_IN as unknown as number) * 24 * 60 * 60 * 1000 ||
        7 * 24 * 60 * 60 * 1000, // ⏰ Hết hạn sau 7 ngày
      path: '/',
    })
  }

  // Xóa tất cả cookies xác thực (khi đăng xuất)
  static clearAuthCookies(res: Response, role: 'admin' | 'user' | 'content') {
    const opts = { path: '/', domain: getCookieDomain() }
    res.clearCookie(`access_token_${role === 'content' ? 'admin' : role}`, opts)
    res.clearCookie(`refresh_token_${role === 'content' ? 'admin' : role}`, opts)
  }
}
