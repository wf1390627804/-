'use client'

import { useState, useEffect, useCallback } from 'react'
import { type FoodItem, type Category, foods as defaultFoods, categories as defaultCategories } from '@/lib/food-data'

const STORAGE_KEY_FOODS = 'custom-foods'
const STORAGE_KEY_CATEGORIES = 'custom-categories'

export function useFoodStore() {
  const [customFoods, setCustomFoods] = useState<FoodItem[]>([])
  const [customCategories, setCustomCategories] = useState<Category[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // 加载本地存储
  useEffect(() => {
    const savedFoods = localStorage.getItem(STORAGE_KEY_FOODS)
    const savedCategories = localStorage.getItem(STORAGE_KEY_CATEGORIES)
    
    if (savedFoods) {
      setCustomFoods(JSON.parse(savedFoods))
    }
    if (savedCategories) {
      setCustomCategories(JSON.parse(savedCategories))
    }
    setIsLoaded(true)
  }, [])

  // 保存到本地存储
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_FOODS, JSON.stringify(customFoods))
    }
  }, [customFoods, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(customCategories))
    }
  }, [customCategories, isLoaded])

  // 合并默认和自定义数据
  const allFoods = [...defaultFoods, ...customFoods]
  const allCategories = [...defaultCategories, ...customCategories]

  // 添加食物
  const addFood = useCallback((food: Omit<FoodItem, 'id'>) => {
    const newFood: FoodItem = {
      ...food,
      id: `custom-${Date.now()}`
    }
    setCustomFoods(prev => [...prev, newFood])
  }, [])

  // 删除自定义食物
  const removeFood = useCallback((id: string) => {
    setCustomFoods(prev => prev.filter(f => f.id !== id))
  }, [])

  // 添加分类
  const addCategory = useCallback((category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: `custom-${Date.now()}`
    }
    setCustomCategories(prev => [...prev, newCategory])
  }, [])

  // 删除自定义分类
  const removeCategory = useCallback((id: string) => {
    setCustomCategories(prev => prev.filter(c => c.id !== id))
    // 同时删除该分类下的自定义食物
    setCustomFoods(prev => prev.filter(f => f.category !== id))
  }, [])

  // 获取某分类下的食物
  const getFoodsByCategory = useCallback((categoryId: string | null) => {
    if (!categoryId) return allFoods
    return allFoods.filter(f => f.category === categoryId)
  }, [allFoods])

  // 随机选择食物
  const getRandomFood = useCallback((categoryId: string | null) => {
    const foods = getFoodsByCategory(categoryId)
    if (foods.length === 0) return null
    return foods[Math.floor(Math.random() * foods.length)]
  }, [getFoodsByCategory])

  return {
    allFoods,
    allCategories,
    customFoods,
    customCategories,
    isLoaded,
    addFood,
    removeFood,
    addCategory,
    removeCategory,
    getFoodsByCategory,
    getRandomFood,
  }
}
