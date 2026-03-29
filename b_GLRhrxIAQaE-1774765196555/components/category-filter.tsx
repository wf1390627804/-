'use client'

import { type Category } from '@/lib/food-data'
import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface CategoryFilterProps {
  categories: Category[]
  customCategoryIds: string[]
  selected: string | null
  onSelect: (categoryId: string | null) => void
  onRemove?: (categoryId: string) => void
}

export function CategoryFilter({ 
  categories, 
  customCategoryIds,
  selected, 
  onSelect,
  onRemove
}: CategoryFilterProps) {
  return (
    <div className="w-full">
      <h2 className="text-sm font-medium text-muted-foreground mb-4 text-center">
        选择美食分类 ~
      </h2>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={() => onSelect(null)}
          className={cn(
            "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
            "border-2 hover:scale-105",
            selected === null
              ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
              : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
          )}
        >
          全部
        </button>
        {categories.map((category) => {
          const isCustom = customCategoryIds.includes(category.id)
          return (
            <div key={category.id} className="relative group">
              <button
                onClick={() => onSelect(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                  "border-2 hover:scale-105",
                  selected === category.id
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
                    : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                )}
              >
                <span className="mr-1.5">{category.emoji}</span>
                {category.name}
              </button>
              {isCustom && onRemove && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemove(category.id)
                  }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
