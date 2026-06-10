'use client'

import authorizedAxios from '@/libs/apis/authorizedAxios'
import { SentenceEvaluation } from '../components/lesson/types'
import { StudySessionPayload } from '@/libs/apis/types'

interface ApiResponse<T = unknown> {
  success: boolean
  data: T
  message: string
}

export async function submitSpeakingPractice(
  speakingId: string,
  sentenceId: string,
  audioData: FormData
): Promise<ApiResponse<{ score: number; message: string }>> {
  const response = await authorizedAxios.post<ApiResponse<{ score: number; message: string }>>(
    `/speaking/user/${speakingId}/${sentenceId}/practice`,
    audioData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  )
  return response.data
}

export async function assessSpeakingPronunciation(
  referenceText: string,
  audioFile: File
): Promise<ApiResponse<unknown>> {
  const formData = new FormData()
  formData.append('audio', audioFile)
  formData.append('text', referenceText)

  const response = await authorizedAxios.post<ApiResponse<unknown>>(
    '/speaking/assess-pronunciation',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  )
  return response.data
}

export async function saveHighestSpeakingScore(
  lessonId: string,
  sentenceEvaluations: SentenceEvaluation[],
  studySession: StudySessionPayload
) {
  const formData = new FormData()

  formData.append('studySession', JSON.stringify(studySession))

  formData.append(
    'sentenceEvaluations',
    JSON.stringify(
      sentenceEvaluations.map(item => ({
        index: item.index,
        score: item.score,
        words: item.words,
        sentence: item.sentence,
        aiFeedback: item.aiFeedback
      }))
    )
  )

  sentenceEvaluations.forEach((item, index) => {
    if (item.audioBlob) {
      formData.append(
        'audios',
        new File([item.audioBlob], `sentence-${index}.webm`, {
          type: item.audioBlob.type || 'audio/webm'
        })
      )
    }
  })

  const response = await authorizedAxios.post(
    `/speaking-scoring/users/${lessonId}/save-highest-score`,
    formData
  )

  return response.data
}
