'use client'

import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function TeenagerCatelogyError({ error, reset }: ErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    router.refresh()
  }

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải danh mục Teenager"
      icon={<AlertCircle className="w-16 h-16 text-red-500" />}
      showRetryButton={true}
      onRetry={handleRetry}
      showBackButton={true}
      backUrl="/dashboard"
      actions={[
        {
          label: 'Quay lại Dashboard',
          onClick: () => {
            window.location.href = '/dashboard'
          },
          variant: 'default',
        },
      ]}
    />
  )
}
