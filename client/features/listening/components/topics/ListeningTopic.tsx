'use client'

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import CardListeningTopic from "./CardListeningTopic"
import { IListening } from "@/features/listening/types"
import { Headphones, Search, Filter, CheckCircle2, BookOpen, BookMarked } from "lucide-react"

interface ListeningTopicProps {
  listenings: IListening[]
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

export function ListeningTopic({ listenings }: ListeningTopicProps) {
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState<string>('all')
  const [status, setStatus] = useState<string>('all')

  const filteredListenings = useMemo(() => {
    const keyword = search.trim().toLowerCase()

    return listenings.filter((item) => {
      const matchesLevel = level === 'all' || item.level === level
      const matchesSearch =
        !keyword ||
        item.title.toLowerCase().includes(keyword) ||
        (item.description && item.description.toLowerCase().includes(keyword))
      
      let matchesStatus = true
      if (status === 'completed') {
        matchesStatus = item.isCompleted === true
      } else if (status === 'incomplete') {
        matchesStatus = item.isCompleted !== true
      }

      return matchesLevel && matchesSearch && matchesStatus
    })
  }, [listenings, search, level, status])

  if (listenings.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4 md:p-6">
        <Card className="max-w-2xl w-full border-2 border-pink-100 shadow-xl">
          <CardContent className="flex flex-col items-center justify-center py-12 md:py-20 px-4">
            <div className="relative mb-6 md:mb-8">
              <div className="absolute inset-0 bg-pink-100 rounded-full blur-2xl md:blur-3xl opacity-60 scale-150" />
              <div className="relative bg-gradient-to-br from-pink-500 to-rose-500 p-6 md:p-8 rounded-full text-white shadow-2xl">
                <Headphones className="w-12 h-12 md:w-16 md:h-16" />
              </div>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Chưa có bài nghe</h3>
            <p className="text-sm md:text-base text-gray-500 text-center max-w-md leading-relaxed">
              Nội dung nghe đang được cập nhật. Vui lòng quay lại sau ít phút nữa nhé!
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-[80vh]">
      <Card className="border-2 border-gray-100 shadow-xl overflow-hidden">
        <CardHeader className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-100 space-y-4 px-4 md:px-8 pt-4 md:pt-8 pb-4 md:pb-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-2 md:p-3 rounded-xl text-white shadow-lg">
                <Headphones className="w-5 h-5 md:w-6 md:h-6" />
              </div>
              <div>
                <CardTitle className="text-lg md:text-2xl font-bold text-gray-800">Thư viện bài nghe</CardTitle>
                <CardDescription className="text-xs md:text-sm text-gray-500 mt-1">
                  Tìm kiếm và lọc các bài nghe theo nhu cầu của bạn
                </CardDescription>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 md:left-4 top-1/2 h-4 w-4 md:h-5 md:w-5 -translate-y-1/2 text-gray-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm kiếm bài nghe..."
                className="pl-9 md:pl-12 py-4 md:py-6 text-sm md:text-base border-2 border-gray-200 focus:border-pink-500 focus:ring-pink-500/20 rounded-xl shadow-sm"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-col gap-4">
              {/* Status Filter */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-500" />
                  <span className="text-xs md:text-sm font-semibold text-gray-600">Trạng thái:</span>
                </div>
                <Tabs defaultValue="all" value={status} onValueChange={setStatus} className="w-full">
                  <TabsList className="bg-gray-100 p-1 w-full grid grid-cols-3 gap-1">
                    <TabsTrigger value="all" className="px-2 py-1.5 md:px-4 md:py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-pink-600 data-[state=active]:shadow-sm text-xs md:text-sm">
                      <BookOpen className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 md:mr-2" />
                      Tất cả
                    </TabsTrigger>
                    <TabsTrigger value="completed" className="px-2 py-1.5 md:px-4 md:py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm text-xs md:text-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 md:mr-2" />
                      Đã học
                    </TabsTrigger>
                    <TabsTrigger value="incomplete" className="px-2 py-1.5 md:px-4 md:py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm text-xs md:text-sm">
                      <BookMarked className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 md:mr-2" />
                      Chưa học
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Level Filter */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs md:text-sm font-semibold text-gray-600">Level:</span>
                </div>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  <Button
                    variant={level === 'all' ? 'default' : 'outline'}
                    onClick={() => setLevel('all')}
                    className={level === 'all' ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white' : 'border-gray-200'}
                    size="sm"
                  >
                    Tất cả
                  </Button>
                  {LEVELS.map((item) => (
                    <Button
                      key={item}
                      variant={level === item ? 'default' : 'outline'}
                      onClick={() => setLevel(item)}
                      className={level === item ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white' : 'border-gray-200'}
                      size="sm"
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 md:p-8">
          {filteredListenings.length === 0 ? (
            <div className="col-span-full py-12 md:py-20 text-center">
              <div className="bg-gray-50 rounded-2xl md:rounded-3xl p-8 md:p-12 inline-block mb-4 md:mb-6">
                <Search className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-2">Không tìm thấy bài nghe</h3>
              <p className="text-xs md:text-sm text-gray-500">
                Không có bài nghe nào phù hợp với điều kiện lọc hiện tại. Vui lòng thử lại!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
              {filteredListenings.map((topic) => (
                <CardListeningTopic key={topic._id} topic={topic} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
