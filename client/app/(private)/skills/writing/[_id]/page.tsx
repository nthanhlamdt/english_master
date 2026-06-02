import { WritingLesson, getWritingLesson } from '@/features/writing'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params

  try {
    const writingData = await getWritingLesson(_id)

    if (!writingData) {
      return (
        <ContentStateDisplay
          type="empty"
          title="Không tìm thấy bài viết"
          message="Nội dung bài viết này không tồn tại hoặc đã bị gỡ bỏ."
          showBackButton
          backUrl="/skills/writing"
        />
      )
    }

    return <WritingLesson writingData={writingData} />
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/skills/writing"
      />
    )
  }
}
