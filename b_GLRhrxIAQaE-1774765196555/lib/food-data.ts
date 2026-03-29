export interface FoodItem {
  id: string
  name: string
  category: string
  emoji: string
  description: string
}

export interface Category {
  id: string
  name: string
  emoji: string
}

export const categories: Category[] = [
  { id: 'chinese', name: '中餐', emoji: '🥢' },
  { id: 'western', name: '西餐', emoji: '🍝' },
  { id: 'japanese', name: '日料', emoji: '🍣' },
  { id: 'korean', name: '韩餐', emoji: '🥘' },
  { id: 'fastfood', name: '快餐', emoji: '🍔' },
  { id: 'snack', name: '小吃', emoji: '🥟' },
]

export const foods: FoodItem[] = [
  // 中餐
  { id: '1', name: '红烧肉', category: 'chinese', emoji: '🍖', description: '肥而不腻，入口即化' },
  { id: '2', name: '宫保鸡丁', category: 'chinese', emoji: '🍗', description: '香辣可口，下饭神器' },
  { id: '3', name: '麻婆豆腐', category: 'chinese', emoji: '🧈', description: '麻辣鲜香，豆腐嫩滑' },
  { id: '4', name: '糖醋排骨', category: 'chinese', emoji: '🍖', description: '酸甜适口，外酥里嫩' },
  { id: '5', name: '鱼香肉丝', category: 'chinese', emoji: '🥩', description: '鱼香味浓，口感丰富' },
  { id: '6', name: '回锅肉', category: 'chinese', emoji: '🥓', description: '肥瘦相间，香辣过瘾' },
  { id: '7', name: '清蒸鱼', category: 'chinese', emoji: '🐟', description: '鲜嫩可口，原汁原味' },
  { id: '8', name: '东坡肘子', category: 'chinese', emoji: '🍖', description: '软糯香醇，肥而不腻' },
  
  // 西餐
  { id: '9', name: '牛排', category: 'western', emoji: '🥩', description: '多汁嫩滑，蛋白满满' },
  { id: '10', name: '意大利面', category: 'western', emoji: '🍝', description: '经典美味，百吃不腻' },
  { id: '11', name: '披萨', category: 'western', emoji: '🍕', description: '芝士拉丝，料足味美' },
  { id: '12', name: '沙拉', category: 'western', emoji: '🥗', description: '清爽健康，低卡美味' },
  { id: '13', name: '法式鹅肝', category: 'western', emoji: '🍽️', description: '细腻柔滑，奢华享受' },
  { id: '14', name: '烤羊排', category: 'western', emoji: '🍖', description: '外焦里嫩，香气四溢' },
  
  // 日料
  { id: '15', name: '寿司', category: 'japanese', emoji: '🍣', description: '新鲜美味，一口一个' },
  { id: '16', name: '拉面', category: 'japanese', emoji: '🍜', description: '浓郁汤底，劲道面条' },
  { id: '17', name: '刺身', category: 'japanese', emoji: '🍥', description: '新鲜生鱼，入口即化' },
  { id: '18', name: '天妇罗', category: 'japanese', emoji: '🍤', description: '酥脆可口，外酥里嫩' },
  { id: '19', name: '鳗鱼饭', category: 'japanese', emoji: '🍱', description: '香甜软糯，回味无穷' },
  { id: '20', name: '日式咖喱', category: 'japanese', emoji: '🍛', description: '香浓美味，暖心暖胃' },
  
  // 韩餐
  { id: '21', name: '韩式烤肉', category: 'korean', emoji: '🥩', description: '滋滋作响，肉香四溢' },
  { id: '22', name: '石锅拌饭', category: 'korean', emoji: '🍚', description: '香脆锅巴，拌匀美味' },
  { id: '23', name: '部队锅', category: 'korean', emoji: '🍲', description: '料足味美，热气腾腾' },
  { id: '24', name: '炸鸡', category: 'korean', emoji: '🍗', description: '外酥里嫩，配啤酒绝了' },
  { id: '25', name: '泡菜汤', category: 'korean', emoji: '🥣', description: '酸辣开胃，暖身暖胃' },
  
  // 快餐
  { id: '26', name: '汉堡', category: 'fastfood', emoji: '🍔', description: '经典美式，方便快捷' },
  { id: '27', name: '炸鸡套餐', category: 'fastfood', emoji: '🍗', description: '香脆多汁，老少皆宜' },
  { id: '28', name: '麦辣鸡腿堡', category: 'fastfood', emoji: '🍔', description: '辣味十足，过瘾解馋' },
  { id: '29', name: '薯条', category: 'fastfood', emoji: '🍟', description: '金黄酥脆，蘸酱更美' },
  { id: '30', name: '卷饼', category: 'fastfood', emoji: '🌯', description: '料足味美，一口满足' },
  
  // 小吃
  { id: '31', name: '煎饼果子', category: 'snack', emoji: '🥞', description: '香脆可口，早餐首选' },
  { id: '32', name: '肉夹馍', category: 'snack', emoji: '🥪', description: '肉香馍酥，陕西风味' },
  { id: '33', name: '小笼包', category: 'snack', emoji: '🥟', description: '皮薄汁多，一口一个' },
  { id: '34', name: '麻辣烫', category: 'snack', emoji: '🍲', description: '麻辣鲜香，自选食材' },
  { id: '35', name: '臭豆腐', category: 'snack', emoji: '🧈', description: '闻着臭吃着香' },
  { id: '36', name: '烤串', category: 'snack', emoji: '🍢', description: '撸串必备，夜宵首选' },
  { id: '37', name: '凉皮', category: 'snack', emoji: '🍜', description: '爽滑筋道，酸辣可口' },
  { id: '38', name: '炒河粉', category: 'snack', emoji: '🍝', description: '镬气十足，粤式经典' },
]

export function getRandomFood(categoryFilter?: string): FoodItem {
  const filteredFoods = categoryFilter 
    ? foods.filter(f => f.category === categoryFilter)
    : foods
  return filteredFoods[Math.floor(Math.random() * filteredFoods.length)]
}

export function getFoodsByCategory(categoryId: string): FoodItem[] {
  return foods.filter(f => f.category === categoryId)
}
