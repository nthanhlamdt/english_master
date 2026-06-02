import { ListVocabularyLesson, getVocabularyTopic } from '@/features/vocabulary'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params

  try {
    const topic = await getVocabularyTopic(_id)

    if (!topic || !topic.vocabularies || topic.vocabularies.length === 0) {
      return (
        <ContentStateDisplay
          type="empty"
          title="Chủ đề trống"
          message="Chủ đề này hiện chưa có từ vựng nào."
          showBackButton
          backUrl="/study/vocabulary"
        />
      )
    }

    return <ListVocabularyLesson topic={topic} />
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
