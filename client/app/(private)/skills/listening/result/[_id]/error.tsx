'use client'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { AlertCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ListeningResultError({ error, reset }: ErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    router.refresh()
  }

  return (
    <ContentStateDisplay
      error={error}
      title="Không thể tải kết quả bài nghe"
      icon={<AlertCircle className="w-16 h-16 text-red-500" />}
      showRetryButton={true}
      onRetry={handleRetry}
      showBackButton={true}
      backUrl="/skills/listening"
      actions={[
        {
          label: 'Quay về danh sách Listening',
          onClick: () => {
            router.push('/skills/listening')
          },
          variant: 'default'
        }
      ]}
    />
  )
}

