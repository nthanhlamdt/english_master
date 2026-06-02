'use client'

import { writing } from '../../types'
import { WritingLessonMain } from './WritingLessonMain'
import { ContentStateType } from '@/components/common/ContentStateDisplay'

interface WritingLessonProps {
  writingData: writing
  error?: { type: ContentStateType, message?: string } | null
}

export function WritingLesson({ writingData }: WritingLessonProps) {
  return (
    <WritingLessonMain writingData={writingData} />
  )
}