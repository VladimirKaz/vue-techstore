import type { Product } from '@/types/product'

const BASE_DOMAIN = 'https://dummyjson.com'
const API_URL = `${BASE_DOMAIN}/products`

interface ApiProduct {
  id: number
  title: string
  price: number
  category: string
  thumbnail: string
  description?: string
}

const mapApiProduct = (item: ApiProduct): Product => ({
  id: Number(item.id),
  title: item.title,
  price: Math.round(item.price * 90),
  category: CATEGORY_TRANSLATIONS[item.category] || item.category,
  image: item.thumbnail,
  description: item.description ?? 'Описание отсутствует',
})

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_URL}?limit=12`)

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`)
  }

  const data = await response.json()
  return data.products.map(mapApiProduct)
}

export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await fetch(`${API_URL}/${id}`)

  if (!response.ok) {
    throw new Error(`Товар не найден (статус ${response.status})`)
  }

  const data = await response.json()
  return mapApiProduct(data)
}

// Traslation on Russian
const CATEGORY_TRANSLATIONS: Record<string, string> = {
  beauty: 'Красота',
  fragrances: 'Парфюмерия',
  furniture: 'Мебель',
  groceries: 'Продукты',
}