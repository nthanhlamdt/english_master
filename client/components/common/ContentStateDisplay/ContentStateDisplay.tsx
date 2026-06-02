'use client'

import { Button } from '@/components/ui/button'
import {
  Lock,
  Crown,
  AlertCircle,
  Loader2,
  ArrowLeft,
  RefreshCw,
  BookOpen
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { UpgradeDialog } from '../upgrades'
import { useState } from 'react'
import { isNormalizedError, NormalizedError } from '@/libs/utils/error'

export type ContentStateType = 'vip' | 'locked' | 'empty' | 'error' | 'loading'

type ApiErrorResponse = {
  success?: boolean
  message?: string
  error?: string
  msg?: string
  code?: string
  statusCode?: number
}

type HttpError = {
  message?: string
  code?: string
  status?: number
  statusCode?: number
  response?: {
    status?: number
    data?: ApiErrorResponse
  }
  data?: ApiErrorResponse
}

interface ContentStateDisplayProps {
  error?: Error | (Error & { digest?: string }) | string | NormalizedError | null
  type?: ContentStateType
  title?: string
  message?: string
  icon?: React.ReactNode
  actions?: Array<{
    label: string
    onClick: () => void
    variant?: 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost' | 'link'
  }>
  onUpgradeSuccess?: () => void
  backUrl?: string
  showBackButton?: boolean
  showRetryButton?: boolean
  onRetry?: () => void
  children?: React.ReactNode
  variant?: 'card' | 'minimal' | 'fullscreen'
  className?: string
}

const defaultConfigs: Record<
  ContentStateType,
  {
    title: string
    message: string
    icon: React.ReactNode
    emoji: string
    accentColor: string
    iconBgColor: string
    iconColor: string
  }
> = {
  vip: {
    title: 'Nội dung VIP',
    message: 'Nội dung này dành riêng cho tài khoản VIP. Hãy nâng cấp để khám phá nhé! 👑',
    icon: <Crown className="w-12 h-12" />,
    emoji: '👑',
    accentColor: 'text-amber-600',
    iconBgColor: 'bg-amber-50',
    iconColor: 'text-amber-600'
  },
  locked: {
    title: 'Bài học chưa mở khóa',
    message: 'Hãy hoàn thành các bài học trước đó để mở khóa nội dung này nhé! 💪',
    icon: <Lock className="w-12 h-12" />,
    emoji: '🔒',
    accentColor: 'text-blue-600',
    iconBgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  empty: {
    title: 'Chưa có nội dung',
    message: 'Hiện tại chưa có dữ liệu để hiển thị. Vui lòng quay lại sau nhé!',
    icon: <BookOpen className="w-12 h-12" />,
    emoji: '📚',
    accentColor: 'text-gray-600',
    iconBgColor: 'bg-gray-50',
    iconColor: 'text-gray-500'
  },
  error: {
    title: 'Ồ, có lỗi xảy ra',
    message: 'Không thể tải dữ liệu. Hãy thử lại sau một chút nhé!',
    icon: <AlertCircle className="w-12 h-12" />,
    emoji: '😅',
    accentColor: 'text-red-600',
    iconBgColor: 'bg-red-50',
    iconColor: 'text-red-600'
  },
  loading: {
    title: 'Đang tải bài học...',
    message: 'Vui lòng đợi trong giây lát, chúng mình đang chuẩn bị nội dung cho bạn!',
    icon: <Loader2 className="w-12 h-12 animate-spin" />,
    emoji: '⏳',
    accentColor: 'text-blue-600',
    iconBgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  }
}

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && value !== null
}

const isHttpError = (error: unknown): error is HttpError => {
  return isObject(error)
}

const getErrorStatus = (error: unknown): number => {
  if (!isHttpError(error)) return 0

  return (
    error.response?.status ||
    error.status ||
    error.statusCode ||
    error.response?.data?.statusCode ||
    0
  )
}

const getErrorCode = (error: unknown): string => {
  if (!isHttpError(error)) return ''

  return (
    error.response?.data?.code ||
    error.data?.code ||
    error.code ||
    ''
  )
}

const getErrorMessage = (error: unknown): string => {
  if (!error) return ''
  if (typeof error === 'string') return error
  if (!isHttpError(error)) return ''

  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.response?.data?.msg ||
    error.data?.message ||
    error.data?.error ||
    error.message ||
    ''
  )
}

export function ContentStateDisplay({
  error,
  type = 'error',
  title,
  message,
  icon,
  actions,
  onUpgradeSuccess,
  backUrl,
  showBackButton = true,
  showRetryButton = false,
  onRetry,
  children,
  className = ''
}: ContentStateDisplayProps) {
  const router = useRouter()
  const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false)

  // Logic mapping error sang ContentStateType và các thông tin hiển thị
  const getErrorInfo = () => {
    // Nếu không có error, sử dụng type và config mặc định (cho loading, empty, etc.)
    if (!error) {
      const config = defaultConfigs[type]

      return {
        type,
        title: title || config.title,
        message: message || config.message,
        icon: icon || config.icon
      }
    }

    // Trường hợp lỗi đã được chuẩn hóa (NormalizedError)
    if (isNormalizedError(error)) {
      let derivedType: ContentStateType = 'error'
      const errorMsg = error.message || ''
      const errorCode = error.code || ''

      if (errorCode === 'VIP_REQUIRED' || errorMsg.includes('VIP_REQUIRED') || errorMsg.includes('Bạn cần nâng cấp tài khoản')) {
        derivedType = 'vip'
      } else if (errorCode === 'LOCKED' || errorMsg.includes('LOCKED') || errorMsg.includes('Bạn chưa unlock content này')) {
        derivedType = 'locked'
      }

      let derivedMessage = message || error.message

      // Nếu message từ error quá kỹ thuật (Next.js masked), thay bằng message thân thiện
      if (errorMsg.includes('Server Components render') || errorMsg.includes('specific message is omitted')) {
        derivedMessage = 'Đã xảy ra sự cố phía hệ thống. Vui lòng thử lại sau.'
      }

      return {
        type: derivedType,
        title: title || (derivedType === 'vip' ? 'Nội dung VIP' : derivedType === 'locked' ? 'Nội dung chưa mở khóa' : 'Ồ, có lỗi xảy ra'),
        message: derivedMessage,
        icon: icon || defaultConfigs[derivedType].icon
      }
    }

    const statusCode = getErrorStatus(error)
    const errorCode = getErrorCode(error)
    const errorMsg = getErrorMessage(error)
    const lowerMsg = errorMsg.toLowerCase()

    const isVipError =
      errorCode === 'VIP_REQUIRED' ||
      lowerMsg.includes('nâng cấp tài khoản') ||
      lowerMsg.includes('nâng cấp') ||
      lowerMsg.includes('vip') ||
      lowerMsg.includes('premium')

    const isLockedError =
      errorCode === 'CONTENT_LOCKED' ||
      errorCode === 'LOCKED' ||
      lowerMsg.includes('chưa unlock') ||
      lowerMsg.includes('chưa mở khóa') ||
      lowerMsg.includes('bài học trước đó')

    const isNotFoundError =
      errorCode === 'CONTENT_NOT_FOUND' ||
      statusCode === 404 ||
      lowerMsg.includes('không tồn tại') ||
      lowerMsg.includes('not found')

    const isUnauthorizedError =
      errorCode === 'UNAUTHORIZED' ||
      statusCode === 401 ||
      lowerMsg.includes('unauthorized') ||
      lowerMsg.includes('vui lòng đăng nhập') ||
      lowerMsg.includes('hết phiên đăng nhập')

    const isForbiddenError =
      errorCode === 'FORBIDDEN' ||
      statusCode === 403 ||
      lowerMsg.includes('không có quyền')

    const isNetworkError =
      lowerMsg.includes('network error') ||
      lowerMsg.includes('failed to fetch') ||
      lowerMsg.includes('fetch failed') ||
      lowerMsg.includes('api error')

    if (isVipError) {
      return {
        type: 'vip' as ContentStateType,
        title: 'Nội dung VIP',
        message:
          errorMsg ||
          'Nội dung này dành riêng cho tài khoản VIP. Hãy nâng cấp để khám phá nhé! 👑',
        icon: <Crown className="w-12 h-12" />
      }
    }

    if (isLockedError) {
      return {
        type: 'locked' as ContentStateType,
        title: 'Nội dung chưa mở khóa',
        message:
          errorMsg ||
          'Bạn chưa mở khóa nội dung này. Hãy hoàn thành các bài học trước đó nhé! 💪',
        icon: <Lock className="w-12 h-12" />
      }
    }

    if (isNotFoundError) {
      return {
        type: 'empty' as ContentStateType,
        title: title || 'Không tìm thấy dữ liệu',
        message:
          message ||
          errorMsg ||
          'Không tìm thấy dữ liệu yêu cầu. Vui lòng quay lại sau.',
        icon: icon || <BookOpen className="w-12 h-12" />
      }
    }

    if (isUnauthorizedError) {
      return {
        type: 'error' as ContentStateType,
        title: title || 'Hết phiên đăng nhập',
        message:
          message ||
          errorMsg ||
          'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
        icon: icon || <AlertCircle className="w-12 h-12" />
      }
    }

    if (isForbiddenError) {
      return {
        type: 'error' as ContentStateType,
        title: title || 'Không có quyền truy cập',
        message:
          message ||
          errorMsg ||
          'Bạn không có quyền truy cập nội dung này.',
        icon: icon || <AlertCircle className="w-12 h-12" />
      }
    }

    if (isNetworkError) {
      return {
        type: 'error' as ContentStateType,
        title: title || 'Lỗi kết nối server',
        message:
          message ||
          'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.',
        icon: icon || <AlertCircle className="w-12 h-12" />
      }
    }

    if (statusCode === 500 || statusCode === 503) {
      return {
        type: 'error' as ContentStateType,
        title: title || 'Lỗi server',
        message:
          message ||
          errorMsg ||
          'Server đang gặp sự cố kỹ thuật. Vui lòng thử lại sau.',
        icon: icon || <AlertCircle className="w-12 h-12" />
      }
    }

    const config = defaultConfigs[type]

    return {
      type,
      title: title || config.title,
      message: message || errorMsg || config.message,
      icon: icon || config.icon
    }
  }

  const {
    type: finalType,
    title: finalTitle,
    message: finalMessage,
    icon: finalIcon
  } = getErrorInfo()

  const config = defaultConfigs[finalType]

  const handleBack = () => {
    if (backUrl) router.push(backUrl)
    else router.back()
  }

  const handleUpgradeClick = () => {
    setIsUpgradeDialogOpen(true)
  }

  const handleUpgradeSuccess = () => {
    setIsUpgradeDialogOpen(false)
    onUpgradeSuccess?.()
  }

  return (
    <>
      <div className={`w-full max-w-xl mx-auto bg-white rounded-2xl ${className}`}>
        <div className="flex flex-col items-center justify-center px-5 sm:px-8 pt-10 pb-6">
          <div className={`${config.iconBgColor} rounded-full p-5 mb-4 ${config.iconColor}`}>
            {finalIcon}
          </div>

          <div className="text-5xl mb-2">{config.emoji}</div>
        </div>

        <div className="flex flex-col items-center justify-center px-5 sm:px-8 pb-10 text-center">
          <h3 className={`text-xl sm:text-2xl font-bold mb-3 ${config.accentColor}`}>
            {finalTitle}
          </h3>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-6 max-w-md">
            {finalMessage}
          </p>

          {children}

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 justify-center w-full">
            {finalType === 'vip' && (
              <Button
                onClick={handleUpgradeClick}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold transition-all duration-300 rounded-xl px-8 py-6"
              >
                <Crown className="w-5 h-5 mr-2" />
                Nâng cấp VIP
              </Button>
            )}

            {showRetryButton && onRetry && (
              <Button
                variant="outline"
                onClick={onRetry}
                className="w-full sm:w-auto border-2 border-blue-300 hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 rounded-xl px-6 py-6"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Thử lại
              </Button>
            )}

            {showBackButton && (
              <Button
                variant="outline"
                onClick={handleBack}
                className="w-full sm:w-auto border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 rounded-xl px-6 py-6"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Quay lại
              </Button>
            )}

            {actions?.map((action, index) => (
              <Button
                key={index}
                variant={action.variant || 'default'}
                onClick={action.onClick}
                className="w-full sm:w-auto rounded-xl px-6 py-6"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <UpgradeDialog
        open={isUpgradeDialogOpen}
        onClose={() => setIsUpgradeDialogOpen(false)}
        onUpgradeSuccess={handleUpgradeSuccess}
      />
    </>
  )
}