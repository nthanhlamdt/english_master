import { ListeningLessonPage, getListeningLesson } from '@/features/listening'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params

  try {
    const listening = await getListeningLesson(_id)

    if (!listening) {
      return (
        <ContentStateDisplay
          type="empty"
          title="Không tìm thấy bài nghe"
          message="Nội dung bài nghe này không tồn tại hoặc đã bị gỡ bỏ."
          showBackButton
          backUrl="/skills/listening"
        />
      )
    }

    return (
      <div className='max-w-7xl mx-auto'>
        <ListeningLessonPage listening={listening} />
      </div>
    )
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/skills/listening"
      />
    )
  }
}
