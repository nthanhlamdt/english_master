import { VocabularyLearning, getVocabularyTopic } from '@/features/vocabulary'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params

  try {
    const topic = await getVocabularyTopic(_id)

    if (!topic) {
      return (
        <ContentStateDisplay
          type="empty"
          title="Không tìm thấy chủ đề"
          message="Chủ đề từ vựng bạn yêu cầu không tồn tại."
          showBackButton
          backUrl="/study/vocabulary"
        />
      )
    }

    return <VocabularyLearning topic={topic} />
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/study/vocabulary"
      />
    )
  }
}
