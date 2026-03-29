'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from '@/components/ui/button'
import { type FoodItem, type Category } from '@/lib/food-data'
import { Sparkles } from 'lucide-react'

interface FoodWheelProps {
  foods: FoodItem[]
  categories: Category[]
  selectedCategory: string | null
  onResult: (food: FoodItem) => void
}

export function FoodWheel({ foods, categories, selectedCategory, onResult }: FoodWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false)
  const [currentFood, setCurrentFood] = useState<FoodItem | null>(null)
  const [displayFood, setDisplayFood] = useState<FoodItem | null>(null)

  const filteredFoods = selectedCategory
    ? foods.filter(f => f.category === selectedCategory)
    : foods

  const spin = useCallback(() => {
    if (isSpinning || filteredFoods.length === 0) return
    
    setIsSpinning(true)
    setCurrentFood(null)
    
    // 快速切换显示效果
    let count = 0
    const maxCount = 20
    const interval = setInterval(() => {
      const randomFood = filteredFoods[Math.floor(Math.random() * filteredFoods.length)]
      setDisplayFood(randomFood)
      count++
      
      if (count >= maxCount) {
        clearInterval(interval)
        const finalFood = filteredFoods[Math.floor(Math.random() * filteredFoods.length)]
        setCurrentFood(finalFood)
        setDisplayFood(finalFood)
        setIsSpinning(false)
        onResult(finalFood)
      }
    }, 100)
  }, [isSpinning, filteredFoods, onResult])

  const getCategoryName = (categoryId: string): string => {
    const category = categories.find(c => c.id === categoryId)
    return category?.name || '全部'
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* 显示区域 - 可爱圆形设计 */}
      <div className="relative">
        {/* 外圈装饰 */}
        <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 blur-xl" />
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary/30 to-accent/30" />
        
        {/* 主圆形区域 */}
        <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-4 border-primary/30 flex items-center justify-center bg-card shadow-2xl overflow-hidden">
          {/* 内圈装饰 */}
          <div className="absolute inset-3 rounded-full border-2 border-dashed border-primary/20" />
          
          {/* 角落装饰 */}
          <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-primary/40" />
          <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-accent/60" />
          <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-accent/60" />
          <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-primary/40" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={displayFood?.id || 'empty'}
              initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 10 }}
              transition={{ duration: 0.15, type: 'spring', stiffness: 300 }}
              className="text-center p-6"
            >
              {displayFood ? (
                <>
                  <motion.span 
                    className="text-6xl md:text-7xl block mb-3"
                    animate={isSpinning ? { rotate: [0, 10, -10, 0] } : {}}
                    transition={{ duration: 0.2, repeat: isSpinning ? Infinity : 0 }}
                  >
                    {displayFood.emoji}
                  </motion.span>
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">{displayFood.name}</h3>
                  {currentFood && (
                    <motion.p 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-muted-foreground mt-2"
                    >
                      {displayFood.description}
                    </motion.p>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-6xl mb-2">🎰</span>
                  <p className="text-sm text-muted-foreground">点击下方按钮开始</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 按钮 */}
      <Button
        onClick={spin}
        disabled={isSpinning || filteredFoods.length === 0}
        size="lg"
        className="px-10 py-7 text-lg font-semibold rounded-full transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/25 gap-2"
      >
        <Sparkles className="w-5 h-5" />
        {isSpinning ? '选择中...' : filteredFoods.length === 0 ? '暂无美食' : '今天吃什么？'}
      </Button>

      {/* 当前筛选提示 */}
      {selectedCategory && (
        <p className="text-sm text-muted-foreground bg-muted/50 px-4 py-1.5 rounded-full">
          当前筛选: {getCategoryName(selectedCategory)} ({filteredFoods.length}种)
        </p>
      )}
    </div>
  )
}
