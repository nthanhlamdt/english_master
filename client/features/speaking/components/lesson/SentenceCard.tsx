'use client'

import { Eye, EyeOff } from 'lucide-react'
import { subtitle } from '../../types'
import { useState } from 'react'

interface SentenceCardProps {
  subtitle: subtitle | null
  currentIndex: number
}

export function SentenceCard({ subtitle, currentIndex }: SentenceCardProps) {
  const [isDisplaySubtitle, setIsDisplaySubtitle] = useState(false)

  if (!subtitle) return null

  const hiddenSubtitle = (subtitle: string) => {
    return subtitle
      .split(' ')
      .map((word) => '*'.repeat(word.length))
      .join(' ')
  }

  return (
    <div className="px-6 pb-4">
      <div className="p-4 rounded-lg transition-all bg-green-50 border-2 border-green-200">
        <div className="text-center">
          <div className="flex items-start justify-center space-x-3 mb-3">
          <p className="text-lg font-bold text-green-600 w-10 h-10 flex items-center justify-center rounded-full bg-green-200">
            <span>{currentIndex + 1}</span>
          </p>

         <div>
            <p className="font-medium text-lg text-green-700">
              {isDisplaySubtitle
                ? subtitle.english
                : hiddenSubtitle(subtitle.english)}
            </p>

            <p className="text-sm text-gray-500 mb-2">
              {isDisplaySubtitle ? subtitle.phonetic : hiddenSubtitle(subtitle.phonetic)}
            </p>

            <p className="text-sm text-blue-600">{isDisplaySubtitle ? subtitle.vietnamese : hiddenSubtitle(subtitle.vietnamese)}</p>
          </div>

          <button
            onClick={() => setIsDisplaySubtitle(!isDisplaySubtitle)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title={isDisplaySubtitle ? 'Ẩn đáp án' : 'Hiện đáp án'}
          >
            {isDisplaySubtitle ? (
              <EyeOff className="w-5 h-5 text-orange-600" />
            ) : (
              <Eye className="w-5 h-5 text-green-600" />
            )}
          </button>
        </div>

          
        </div>
      </div>
    </div>
  )
}