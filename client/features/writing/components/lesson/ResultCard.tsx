'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  Award,
  BookOpen,
  Sparkles,
  Star,
  Target,
  Trophy,
  Home,
  RotateCcw,
  ArrowLeft,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { resultWriting } from '../../types'

interface props {
  result: resultWriting
  onRetry?: () => void
}

export default function ResultCard({ result, onRetry }: props) {
  const { _id } = useParams()
  const router = useRouter()
  const [showRevised, setShowRevised] = useState(false)

  const total =
    (result?.rubricContent?.point || 0) +
    (result?.rubricStructure?.point || 0) +
    (result?.rubricGrammar?.point || 0) +
    (result?.rubricVocabulary?.point || 0)

  const grade = total >= 85 ? 'A' : total >= 70 ? 'B' : total >= 55 ? 'C' : 'D'

  const gradeColor =
    total >= 85
      ? 'from-emerald-500 to-green-500'
      : total >= 70
        ? 'from-blue-500 to-cyan-500'
        : total >= 55
          ? 'from-yellow-500 to-orange-500'
          : 'from-red-500 to-pink-500'

  const gradeIcon = total >= 85 ? '🏆' : total >= 70 ? '🥈' : total >= 55 ? '🥉' : '📝'

  const handleGoHome = () => router.replace('/dashboard')

  const handleRetry = () => {
    if (onRetry) onRetry()
    else router.replace(`/skills/writing/${_id}`)
  }

  const handleBackToWriting = () => router.replace('/skills/writing')

  const rubrics = [
    {
      title: 'Nội Dung',
      point: result?.rubricContent?.point || 0,
      feedback: result?.rubricContent?.feedback || [],
      icon: BookOpen,
      cardClass: 'from-blue-50 to-indigo-50 border-blue-200/50',
      iconClass: 'from-blue-500 to-indigo-500',
      textClass: 'text-blue-600',
      progressClass: 'bg-blue-100'
    },
    {
      title: 'Ngữ Pháp',
      point: result?.rubricGrammar?.point || 0,
      feedback: result?.rubricGrammar?.feedback || [],
      icon: Award,
      cardClass: 'from-green-50 to-emerald-50 border-green-200/50',
      iconClass: 'from-green-500 to-emerald-500',
      textClass: 'text-green-600',
      progressClass: 'bg-green-100'
    },
    {
      title: 'Cấu trúc',
      point: result?.rubricStructure?.point || 0,
      feedback: result?.rubricStructure?.feedback || [],
      icon: Target,
      cardClass: 'from-purple-50 to-violet-50 border-purple-200/50',
      iconClass: 'from-purple-500 to-violet-500',
      textClass: 'text-purple-600',
      progressClass: 'bg-purple-100'
    },
    {
      title: 'Từ Vựng',
      point: result?.rubricVocabulary?.point || 0,
      feedback: result?.rubricVocabulary?.feedback || [],
      icon: Sparkles,
      cardClass: 'from-orange-50 to-amber-50 border-orange-200/50',
      iconClass: 'from-orange-500 to-amber-500',
      textClass: 'text-orange-600',
      progressClass: 'bg-orange-100'
    }
  ]

  return (
    <Card className="w-full max-w-7xl mx-auto border-0 overflow-hidden relative rounded-2xl">
      <CardHeader className="p-0 border-0 overflow-hidden relative">
        <div className={`bg-gradient-to-r ${gradeColor} px-4 py-5 sm:p-6 rounded-t-xl text-white relative z-10`}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="relative shrink-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <Trophy className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>

                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                  <span className="text-xs">{gradeIcon}</span>
                </div>
              </div>

              <div className="min-w-0">
                <CardTitle className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 leading-tight">
                  Kết quả chấm điểm
                </CardTitle>
                <p className="text-white/90 text-sm sm:text-lg">
                  Đánh giá chi tiết từ AI
                </p>
              </div>
            </div>

            <div className="sm:text-right bg-white/10 sm:bg-transparent rounded-2xl p-4 sm:p-0">
              <div className="text-4xl sm:text-5xl font-bold mb-1">{total}/100</div>
              <div className="text-xl sm:text-2xl font-semibold text-white/90">{grade}</div>
              <div className="text-xs sm:text-sm text-white/80 mt-1">Điểm tổng kết</div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-4 py-5 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 relative z-10">
        <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl border border-gray-200/50 shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-white" />
              </div>

              <div className="min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-white">Bài viết của bạn</h3>
                <p className="text-white/80 text-sm">Nội dung bài viết đã nộp</p>
              </div>
            </div>

            {result.revisedContent && (
              <Button
                onClick={() => setShowRevised(!showRevised)}
                variant="outline"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-sm"
              >
                {showRevised ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-2" />
                    Ẩn bản đã sửa
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-2" />
                    Xem bản đã sửa
                  </>
                )}
              </Button>
            )}
          </div>

          <div className="p-4 sm:p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                <span className="text-sm font-semibold text-gray-700">Bài viết gốc</span>
              </div>

              <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm">
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-sm sm:text-base break-words">
                  {result.content || 'Không có nội dung'}
                </p>
              </div>
            </div>

            {result.revisedContent && showRevised && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-sm font-semibold text-gray-700">Bản đã được AI sửa</span>
                </div>

                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 sm:p-6 border-2 border-emerald-200 shadow-sm">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-wrap text-sm sm:text-base break-words">
                    {result.revisedContent}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {rubrics.map((item) => {
            const Icon = item.icon
            const percent = Math.round((item.point / 25) * 100)

            return (
              <div
                key={item.title}
                className={`group bg-gradient-to-br ${item.cardClass} p-4 sm:p-6 rounded-2xl border hover:shadow-lg hover:scale-[1.01] sm:hover:scale-[1.02] transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 bg-gradient-to-r ${item.iconClass} rounded-xl flex items-center justify-center shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-800 text-base sm:text-lg truncate">
                      {item.title}
                    </h4>
                  </div>

                  <div className="text-right shrink-0">
                    <div className={`text-2xl sm:text-3xl font-bold ${item.textClass}`}>
                      {item.point}
                    </div>
                    <div className="text-sm text-gray-500">/ 25</div>
                  </div>
                </div>

                <Progress value={percent} className={`h-3 mb-4 ${item.progressClass}`} />

                <p className="text-sm text-gray-600 mb-4 font-medium">
                  Hiệu quả đạt {percent}%
                </p>

                <div className="space-y-3 h-auto max-h-60 sm:h-48 overflow-y-auto pr-1">
                  {item.feedback.length > 0 ? (
                    item.feedback.map((feedback: string, index: number) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-white/60 rounded-xl">
                        <Star className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                        <span className="text-gray-700 text-sm leading-relaxed break-words">
                          {feedback}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 bg-white/60 rounded-xl text-sm text-gray-500">
                      Chưa có nhận xét.
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6 rounded-2xl border border-blue-200/50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 text-white" />
            </div>
            <h4 className="font-bold text-blue-800 text-base sm:text-lg">
              Nhận xét tổng quan
            </h4>
          </div>

          <p className="text-blue-700 leading-relaxed text-sm sm:text-base break-words">
            Bài viết đạt{' '}
            <span className="font-bold text-blue-800">{total}/100</span>{' '}
            với mức <span className="font-bold text-blue-800">{grade}</span>.{' '}
            {result.overallFeedback}
          </p>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-4 sm:p-6 rounded-2xl border border-orange-200/50 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <h4 className="font-bold text-orange-800 text-base sm:text-lg">
              Gợi ý cải thiện
            </h4>
          </div>

          <div className="space-y-3">
            {(result.suggested || []).map((suggested: string, index: number) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-white/60 rounded-xl hover:bg-white/80 transition-colors duration-200"
              >
                <div className="w-2 h-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-2 shrink-0" />
                <span className="text-orange-700 leading-relaxed text-sm sm:text-base break-words">
                  {suggested}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-50 to-slate-50 p-4 sm:p-6 rounded-2xl border border-gray-200/50 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Button
              onClick={handleGoHome}
              className="w-full px-5 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 sm:hover:scale-105"
            >
              <Home className="w-5 h-5 mr-2" />
              Trang chủ
            </Button>

            <Button
              onClick={handleBackToWriting}
              variant="outline"
              className="w-full px-5 py-3 border-2 border-purple-300 text-purple-700 hover:bg-purple-50 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 sm:hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Quay lại
            </Button>

            <Button
              onClick={handleRetry}
              className="w-full px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 sm:hover:scale-105"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Làm lại
            </Button>
          </div>

          <p className="text-center mt-4 text-xs sm:text-sm text-gray-600">
            Chúc mừng bạn đã hoàn thành bài viết! Hãy tiếp tục luyện tập để cải thiện kỹ năng.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}