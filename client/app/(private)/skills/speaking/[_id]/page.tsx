import { SpeakingLessonPage, getSpeakingLesson } from '@/features/speaking'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params

  try {
    const speaking = await getSpeakingLesson(_id)

    if (!speaking) {
      return (
        <ContentStateDisplay
          type="empty"
          title="Không tìm thấy bài nói"
          message="Nội dung bài nói này không tồn tại hoặc đã bị gỡ bỏ."
          showBackButton
          backUrl="/skills/speaking"
        />
      )
    }

    return <SpeakingLessonPage speaking={speaking} />
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/skills/speaking"
      />
    )
  }
}