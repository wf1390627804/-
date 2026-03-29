'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus } from 'lucide-react'
import { type Category } from '@/lib/food-data'

interface AddFoodDialogProps {
  categories: Category[]
  onAdd: (food: { name: string; category: string; emoji: string; description: string }) => void
}

const commonEmojis = ['🍜', '🍛', '🍝', '🍲', '🍱', '🍣', '🍤', '🍗', '🍖', '🥩', '🍔', '🌮', '🥟', '🥗', '🍕', '🌯', '🥪', '🍰', '🍨', '🧁']

export function AddFoodDialog({ categories, onAdd }: AddFoodDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [emoji, setEmoji] = useState('🍜')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !category) return

    onAdd({
      name: name.trim(),
      category,
      emoji,
      description: description.trim() || '好吃的美食'
    })

    // 重置表单
    setName('')
    setCategory('')
    setEmoji('🍜')
    setDescription('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-full border-dashed border-2 hover:border-primary hover:bg-primary/5">
          <Plus className="w-4 h-4 mr-1" />
          添加美食
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">添加新美食</DialogTitle>
          <DialogDescription className="text-center">
            添加你喜欢的美食到列表中
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">美食名称</label>
            <Input
              placeholder="例如：螺蛳粉"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">选择分类</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="选择一个分类" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <span className="mr-2">{cat.emoji}</span>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">选择图标</label>
            <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-xl">
              {commonEmojis.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`w-10 h-10 text-xl rounded-lg transition-all ${
                    emoji === e 
                      ? 'bg-primary text-primary-foreground scale-110 shadow-md' 
                      : 'hover:bg-secondary'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">简短描述（可选）</label>
            <Input
              placeholder="例如：酸辣可口，让人上瘾"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl"
            />
          </div>

          <Button 
            type="submit" 
            disabled={!name.trim() || !category}
            className="w-full rounded-xl mt-2"
          >
            添加美食
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
