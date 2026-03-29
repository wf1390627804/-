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
import { FolderPlus } from 'lucide-react'

interface AddCategoryDialogProps {
  onAdd: (category: { name: string; emoji: string }) => void
}

const categoryEmojis = ['🍽️', '🥡', '🍴', '🥄', '🍳', '🧆', '🥙', '🫔', '🌶️', '🍿', '🥤', '☕', '🧋', '🍵', '🍶', '🥃', '🍦', '🧇', '🥐', '🥖']

export function AddCategoryDialog({ onAdd }: AddCategoryDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('🍽️')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    onAdd({
      name: name.trim(),
      emoji,
    })

    setName('')
    setEmoji('🍽️')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-full border-dashed border-2 hover:border-primary hover:bg-primary/5">
          <FolderPlus className="w-4 h-4 mr-1" />
          添加分类
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-xl">添加新分类</DialogTitle>
          <DialogDescription className="text-center">
            创建你自己的美食分类
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">分类名称</label>
            <Input
              placeholder="例如：甜品、夜宵、家常菜"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">选择图标</label>
            <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-xl">
              {categoryEmojis.map((e) => (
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

          <Button 
            type="submit" 
            disabled={!name.trim()}
            className="w-full rounded-xl mt-2"
          >
            创建分类
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
