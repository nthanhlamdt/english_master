'use client'

import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GrammarLessonError({ error, reset }: ErrorProps) {
  const router = useRouter()

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải bài học ngữ pháp"
      icon={<AlertCircle className="w-16 h-16 text-red-500" />}
      showRetryButton
      onRetry={() => {
        reset()
        router.refresh()
      }}
      showBackButton
      backUrl="/study/grammar"
      actions={[
        {
          label: 'Quay về danh sách bài học',
          onClick: () => router.push('/study/grammar'),
          variant: 'default'
        }
      ]}
    />
  )
}
