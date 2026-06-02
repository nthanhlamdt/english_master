import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { Crown } from "lucide-react";

interface props {
  _id: string
  sound: string
  soundType: 'vowel' | 'diphthong' | 'consonant'
  examples: {
    word: string
    phonetic: string
    vietnamese: string
  }[]
  progress: number
  isVipRequired?: boolean
  compactMobile?: boolean
}

export default function CardIpa({ sound, soundType, examples, progress, _id, isVipRequired, compactMobile = false }: props) {
  const firstExample = examples?.[0]
  const score = Math.round(progress || 0)

  const soundTypeColor = {
    vowel: 'from-red-500 to-red-400',
    diphthong: 'from-green-500 to-green-400',
    consonant: 'from-blue-500 to-blue-400',
  }

  const borderTypeColor = {
    vowel: 'border-red-500/40',
    diphthong: 'border-green-500/40',
    consonant: 'border-blue-500/40',
  }

  return (
    <Link
      href={`/study/ipa/learn/${_id}`}
      className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border border-border/60 bg-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-950/30 min-h-[110px] lg:min-h-[100px] lg:p-1 ${borderTypeColor[soundType]}`}
    >
      {isVipRequired && (
        <div className="absolute -top-1 -right-1 z-30 bg-yellow-500 rounded-full p-0.5 md:p-1 shadow-lg border-2 border-white">
          <Crown className="w-3 h-3 md:w-4 md:h-4 text-white fill-white" />
        </div>
      )}
      <div className={`flex items-center justify-center rounded-full bg-gradient-to-br text-white font-bold shadow-sm ${soundTypeColor[soundType]} h-10 w-10 text-xl lg:h-12 lg:w-12 lg:text-2xl xl:h-16 xl:w-16 xl:text-3xl mb-1.5 md:mb-2`}>
        {sound}
      </div>
      {compactMobile ? (
        <span className="text-[11px] font-medium text-muted-foreground">{score}%</span>
      ) : (
        <>
          <p className="w-full truncate text-center text-sm md:text-base">{firstExample?.word ?? ''}</p>
          <p className="mt-0.5 w-full truncate text-center text-xs text-muted-foreground md:text-sm">{firstExample?.phonetic ?? ''}</p>

          <div className="relative mt-1.5 w-full md:mt-2">
            <Progress value={progress} className="h-2.5 md:h-3.5" />
            <span className="absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 text-[10px] font-medium text-muted-foreground md:text-[11px]">
              {score}%
            </span>
          </div>
        </>
      )}
    </Link>
  )
}
