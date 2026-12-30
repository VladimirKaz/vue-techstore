import {ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '@/types/product'

export interface CartItem {
  product: Product
  quantity: number
}

const STORAGE_KEY = 'techstore-cart'

const loadCartFromStorage = (): CartItem[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (error) {
    console.error('Ошибка чтения корзины из localStorage:', error)
    return []
  }
}

export const useCartStore = defineStore('cart', ()=> {
  const items = ref<CartItem[]>(loadCartFromStorage())

   watch(
    items,
    (newItems) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
    },
    { deep: true },
  )

  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  })

  const addToCart = (product: Product) => {
    const existingItem = items.value.find((item) => item.product.id === product.id)

    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({product, quantity: 1})
    }
  }

  const updateQuantity = (productId: Product['id'], delta: number) => {
    const item = items.value.find((i) => i.product.id === productId)

    if (!item) return

    item.quantity += delta
    if (item.quantity <= 0) {
      removeFromCart(productId)
    }
  }

  const removeFromCart = (productId: Product['id']) => {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  const clearCart = () => {
    items.value = []
  }

   return {
    items,
    totalCount,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  }
}) 