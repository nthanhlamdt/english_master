'use client'

import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ReadingLessonErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ReadingLessonError({ error, reset }: ReadingLessonErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    router.refresh()
  }

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải bài đọc"
      icon={<AlertCircle className="h-16 w-16 text-red-500" />}
      showRetryButton={true}
      onRetry={handleRetry}
      showBackButton={true}
      backUrl="/skills/reading"
      actions={[
        {
          label: 'Quay về danh sách Reading',
          onClick: () => {
            router.push('/skills/reading')
          },
          variant: 'default'
        }
      ]}
    />
  )
}
