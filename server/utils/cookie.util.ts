import { Response, CookieOptions } from 'express'

type AuthRole = 'admin' | 'user' | 'content'

const isProduction = process.env.NODE_ENV === 'production'

const getSameSite = (): CookieOptions['sameSite'] => (isProduction ? 'none' : 'lax')

const getPositiveNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value)

  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

// JWT_EXPIRES_IN: số phút, mặc định 30 phút
const getAccessTokenMaxAge = (): number =>
  getPositiveNumber(process.env.JWT_EXPIRES_IN, 30) * 60 * 1000

// JWT_REFRESH_EXPIRES_IN: số ngày, mặc định 7 ngày
const getRefreshTokenMaxAge = (): number =>
  getPositiveNumber(process.env.JWT_REFRESH_EXPIRES_IN, 7) * 24 * 60 * 60 * 1000

const getCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: getSameSite(),
  path: '/',
  // Không đặt domain: cookie chỉ thuộc domain của API.
})

const getCookieRole = (role: AuthRole): 'admin' | 'user' => (role === 'content' ? 'admin' : role)

export class CookieUtil {
  /**
   * Đặt access token vào cookie.
   */
  static setAccessTokenCookie(res: Response, token: string, role: AuthRole): void {
    res.cookie(`access_token_${role}`, token, {
      ...getCookieOptions(),
      maxAge: getAccessTokenMaxAge(),
    })
  }

  /**
   * Đặt refresh token vào cookie.
   */
  static setRefreshTokenCookie(res: Response, token: string, role: AuthRole): void {
    res.cookie(`refresh_token_${role}`, token, {
      ...getCookieOptions(),
      maxAge: getRefreshTokenMaxAge(),
    })
  }

  /**
   * Xóa cookie xác thực khi đăng xuất.
   */
  static clearAuthCookies(res: Response, role: AuthRole): void {
    const cookieRole = getCookieRole(role)
    const options = getCookieOptions()

    res.clearCookie(`access_token_${cookieRole}`, options)
    res.clearCookie(`refresh_token_${cookieRole}`, options)
  }
}
