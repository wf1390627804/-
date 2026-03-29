'use client'

import { useState, useCallback } from 'react'
import { FoodWheel } from '@/components/food-wheel'
import { CategoryFilter } from '@/components/category-filter'
import { HistoryList } from '@/components/history-list'
import { AddFoodDialog } from '@/components/add-food-dialog'
import { AddCategoryDialog } from '@/components/add-category-dialog'
import { useFoodStore } from '@/hooks/use-food-store'
import { type FoodItem } from '@/lib/food-data'
import { Utensils, Heart } from 'lucide-react'

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [history, setHistory] = useState<FoodItem[]>([])
  
  const {
    allFoods,
    allCategories,
    customCategories,
    isLoaded,
    addFood,
    addCategory,
    removeCategory,
  } = useFoodStore()

  const handleResult = useCallback((food: FoodItem) => {
    setHistory(prev => [food, ...prev].slice(0, 10))
  }, [])

  const handleClearHistory = useCallback(() => {
    setHistory([])
  }, [])

  const handleRemoveCategory = useCallback((categoryId: string) => {
    removeCategory(categoryId)
    // 如果删除的是当前选中的分类，重置选择
    if (selectedCategory === categoryId) {
      setSelectedCategory(null)
    }
  }, [removeCategory, selectedCategory])

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b-2 border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground">
              <Utensils className="w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold text-foreground">今天吃什么</h1>
          </div>
          <span className="text-sm text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
            {allFoods.length} 种美食
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <section className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            不知道吃什么？
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            让命运来决定吧 ~
          </p>
        </section>

        {/* Category Filter */}
        <section className="mb-8">
          <CategoryFilter
            categories={allCategories}
            customCategoryIds={customCategories.map(c => c.id)}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            onRemove={handleRemoveCategory}
          />
        </section>

        {/* 自定义按钮组 */}
        <section className="flex justify-center gap-3 mb-12">
          <AddCategoryDialog onAdd={addCategory} />
          <AddFoodDialog categories={allCategories} onAdd={addFood} />
        </section>

        {/* Food Wheel */}
        <section className="flex justify-center mb-16">
          <FoodWheel
            foods={allFoods}
            categories={allCategories}
            selectedCategory={selectedCategory}
            onResult={handleResult}
          />
        </section>

        {/* History */}
        <section className="flex justify-center">
          <HistoryList
            history={history}
            categories={allCategories}
            onClear={handleClearHistory}
          />
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-border mt-auto bg-card/50">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            每一餐都值得期待
            <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
          </p>
        </div>
      </footer>
    </main>
  )
}
