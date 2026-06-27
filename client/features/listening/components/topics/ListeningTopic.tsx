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
        item.description.toLowerCase().includes(keyword)
      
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
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <Card className="max-w-2xl w-full border-2 border-pink-100 shadow-xl">
          <CardContent className="flex flex-col items-center justify-center py-20 px-4">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-pink-100 rounded-full blur-3xl opacity-60 scale-150" />
              <div className="relative bg-gradient-to-br from-pink-500 to-rose-500 p-8 rounded-full text-white shadow-2xl">
                <Headphones className="w-16 h-16" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Chưa có bài nghe</h3>
            <p className="text-base text-gray-500 text-center max-w-md leading-relaxed">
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
        <CardHeader className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-100 space-y-6 px-8 pt-8 pb-6">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-3 rounded-xl text-white shadow-lg">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-2xl font-bold text-gray-800">Thư viện bài nghe</CardTitle>
                <CardDescription className="text-gray-500 mt-1">
                  Tìm kiếm và lọc các bài nghe theo nhu cầu của bạn
                </CardDescription>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm kiếm bài nghe theo tên hoặc nội dung..."
                className="pl-12 py-6 text-base border-2 border-gray-200 focus:border-pink-500 focus:ring-pink-500/20 rounded-xl shadow-sm"
              />
            </div>

            {/* Filters Row */}
            <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
              {/* Status Filter */}
              <div className="flex items-center gap-3">
                <Filter className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-gray-600">Trạng thái:</span>
                <Tabs defaultValue="all" value={status} onValueChange={setStatus} className="w-auto">
                  <TabsList className="bg-gray-100 p-1">
                    <TabsTrigger value="all" className="px-4 py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-pink-600 data-[state=active]:shadow-sm">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Tất cả
                    </TabsTrigger>
                    <TabsTrigger value="completed" className="px-4 py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-emerald-600 data-[state=active]:shadow-sm">
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Đã học
                    </TabsTrigger>
                    <TabsTrigger value="incomplete" className="px-4 py-2 rounded-lg data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm">
                      <BookMarked className="w-4 h-4 mr-2" />
                      Chưa học
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Level Filter */}
              <div className="flex items-center gap-3 ml-auto">
                <span className="text-sm font-semibold text-gray-600">Level:</span>
                <div className="flex flex-wrap gap-2">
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

        <CardContent className="p-8">
          {filteredListenings.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <div className="bg-gray-50 rounded-3xl p-12 inline-block mb-6">
                <Search className="w-16 h-16 text-gray-300 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">Không tìm thấy bài nghe</h3>
              <p className="text-gray-500">
                Không có bài nghe nào phù hợp với điều kiện lọc hiện tại. Vui lòng thử lại!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
