'use client'

import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { useRouter } from 'next/navigation'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ResultError({ error, reset }: ErrorProps) {
  const router = useRouter()

  const handleRetry = () => {
    reset()
    router.refresh()
  }

  return (
    <ContentStateDisplay
      error={error}
      showRetryButton={true}
      onRetry={handleRetry}
      showBackButton={true}
      backUrl="/dashboard"
      actions={[
        {
          label: 'Quay về Dashboard',
          onClick: () => {
            window.location.href = '/dashboard'
          },
          variant: 'default',
        },
      ]}
    />
  )
}

