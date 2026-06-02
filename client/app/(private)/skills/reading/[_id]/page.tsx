import { getReadingLesson } from '@/features/reading/services/readingService'
import { ReadingLessonClient } from '@/features/reading/components/lesson/ReadingLessonClient'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params
  
  try {
    const reading = await getReadingLesson(_id)
    return <ReadingLessonClient reading={reading} />
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/skills/reading"
      />
    )
  }
}
