'use client'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function IpaLearningError({ error, reset }: ErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    router.refresh()
  }

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải bài học IPA"
      icon={<AlertCircle className="w-16 h-16 text-red-500" />}
      showRetryButton={true}
      onRetry={handleRetry}
      showBackButton={true}
      backUrl="/study/ipa"
      actions={[
        {
          label: 'Quay về danh sách IPA',
          onClick: () => {
            router.push('/study/ipa')
          },
          variant: 'default'
        }
      ]}
    />
  )
}

