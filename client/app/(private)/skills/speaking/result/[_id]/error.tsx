'use client'

import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function SpeakingResultError({ error, reset }: ErrorProps) {
  const router = useRouter()

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải thành tích Speaking"
      icon={<AlertCircle className="w-16 h-16 text-red-500" />}
      showRetryButton
      onRetry={() => {
        reset()
        router.refresh()
      }}
      showBackButton
      backUrl="/skills/speaking"
    />
  )
}
