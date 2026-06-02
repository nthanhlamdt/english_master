import { GrammarLessonFlow } from '@/features/grammar'
import { getGrammarLesson } from '@/features/grammar/services/grammarService'
import { ContentStateDisplay } from '@/components/common/ContentStateDisplay'
import { normalizeServerError } from '@/libs/utils/error'

export default async function page({ params }: { params: Promise<{ _id: string }> }) {
  const { _id } = await params
  
  try {
    const lesson = await getGrammarLesson(_id)
    return <GrammarLessonFlow lesson={lesson} topicId={_id} />
  } catch (error) {
    return (
      <ContentStateDisplay
        error={normalizeServerError(error)}
        showRetryButton
        showBackButton
        backUrl="/study/grammar"
      />
    )
  }
}
