/**
 * Chuẩn hóa lỗi từ Server Side (fetchServer) để truyền xuống Client Component
 * Tránh việc Next.js mask lỗi trong production
 */
export interface NormalizedError {
  isError: true
  status?: number
  message: string
  code?: string
  digest?: string
}

interface ServerErrorResponse {
  status?: number
  message?: string
  code?: string
  response?: {
    status?: number
    data?: {
      message?: string
      code?: string
    }
  }
  digest?: string
}

export function normalizeServerError(error: unknown): NormalizedError {
  // Nếu đã là NormalizedError thì trả về luôn
  if (isNormalizedError(error)) return error

  const err = error as ServerErrorResponse

  const status = err?.status || err?.response?.status || 500
  const message = err?.message || err?.response?.data?.message || 'Đã xảy ra lỗi không xác định'

  return {
    isError: true,
    status,
    message,
    digest: err?.digest
  }
}

/**
 * Kiểm tra xem một object có phải là NormalizedError hay không
 */
export function isNormalizedError(obj: unknown): obj is NormalizedError {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    (obj as Record<string, unknown>).isError === true
  )
}
