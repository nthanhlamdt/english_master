'use client'
import { ProgessBar } from "@/features/quizz/components/ProgessBar";
import { getTime } from "@/libs/utils";
import { ArrowLeft, Brain, Clock, FileQuestion } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface props {
  question: number
  finished: () => void
  questionNumber: number
  quizzLength: number
}

export function HeaderQuizzLayout({ question, finished, questionNumber, quizzLength }: props) {
  const router = useRouter()
  const [time, setTime] = useState<number>(question * 60)

  //tiếng đồ hồ kêu
  // const audio = new Audio('/sounds/tiengdongho.mp3')
  // audio.play()

  useEffect(() => {
    if (time === 0) {
      finished()
    }
    const interval = setInterval(() => {
      setTime(prev => prev - 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [time, finished])

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur px-3 sm:px-5 pt-3">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1 sm:mb-2 sm:gap-2 text-sm sm:text-base text-gray-600 pr-2 sm:pr-4 md:border-r md:border-r-gray-300 shrink-0"
      >
        <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Quay lại bài học</span>
      </button>

      <div className="flex flex-col mb-3 gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex md:justify-start gap-2 sm:gap-4 min-w-0">
          <div className="min-w-full mx-auto text-center flex items-center justify-center gap-4 sm:gap-3">
            <div className="">
              <h1 className="flex items-center justify-center gap-2 text-sm sm:text-lg md:text-xl font-bold truncate">
                <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500 shrink-0" />
                Bài kiểm tra
              </h1>
              <p className="flex items-center justify-center gap-2 text-[11px] text-center sm:text-xs md:text-sm text-gray-500 truncate">
                Personal Pronouns (Đại từ nhân xưng)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:flex md:items-center md:gap-4 text-xs sm:text-sm">
          <span className="flex items-center justify-center md:justify-start gap-1 rounded-md bg-gray-50 px-2 py-1">
            <Clock className="w-4 h-4" /> {getTime(time)}
          </span>
          <span className="flex items-center justify-center md:justify-start gap-1 rounded-md bg-gray-50 px-2 py-1">
            <FileQuestion className="w-4 h-4" /> {questionNumber}/{question}
          </span>
        </div>
      </div>

      <ProgessBar progress={questionNumber / quizzLength * 100} />
    </header>
  )
}
