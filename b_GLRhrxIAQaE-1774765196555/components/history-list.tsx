'use client'

import { type FoodItem, type Category } from '@/lib/food-data'
import { motion, AnimatePresence } from 'motion/react'
import { Trash2 } from 'lucide-react'

interface HistoryListProps {
  history: FoodItem[]
  categories: Category[]
  onClear: () => void
}

export function HistoryList({ history, categories, onClear }: HistoryListProps) {
  const getCategoryName = (categoryId: string): string => {
    const category = categories.find(c => c.id === categoryId)
    return category?.name || ''
  }

  if (history.length === 0) {
    return null
  }

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <span>今日选择记录</span>
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs">
            {history.length}
          </span>
        </h2>
        <button
          onClick={onClear}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-destructive/10"
        >
          <Trash2 className="w-3 h-3" />
          清空
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {history.map((food, index) => (
            <motion.div
              key={`${food.id}-${index}`}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex items-center gap-3 p-3 rounded-2xl border-2 border-border bg-card hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <span className="text-2xl">{food.emoji}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{food.name}</p>
                <p className="text-xs text-muted-foreground">{getCategoryName(food.category)}</p>
              </div>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                #{history.length - index}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
