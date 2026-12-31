<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { fetchProductById } from '@/services/productService'
  import { useCartStore } from '@/stores/cartStore'
  import type { Product } from '@/types/product'

  const route = useRoute()
  const cartStore = useCartStore()

  const product = ref<Product | null>(null)
  const isLoading = ref(true)
  const error = ref<string | null>(null)

  onMounted(async () => {
    const id = Number(route.params.id)

    if (Number.isNaN(id)) {
      error.value = 'Некорректный ID товара'
      isLoading.value = false
      return
    }

    try {
      product.value = await fetchProductById(id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ошибка загрузки товара'
    } finally {
      isLoading.value = false
    }
  })
</script>

<template>
  <main class="product-page">
    <RouterLink to="/" class="back-link">← Вернуться в каталог</RouterLink>

    <div v-if="isLoading" class="status-box">
      <p>Загрузка информации о товаре...</p>
    </div>

    <div v-if="product" class="product-detail">
      <img :src="product.image" :alt="product.title" class="product-detail__image" />

      <div class="product-detail__info">
        <span class="product-detail__category">{{ product.category }}</span>
        <h1 class="product-detail__title">{{ product.title }}</h1>
        <p class="product-detail__description">{{ product.description }}</p>

        <div class="product-detail__price">
          {{ product.price.toLocaleString('ru-RU') }} ₽
        </div>

        <button
          class="product-detail__button" 
          type="button"
          @click="cartStore.addToCart(product)"
        >
          Добавить в корзину
        </button>
      </div>
    </div>
    
    <div v-else class="not-found">
      <h2>{{ error || 'Товар не найден' }}</h2>
      <p>Возможно, он был удалён или указана неверная ссылка.</p>
      <RouterLink to="/" class="back-btn">На главную</RouterLink>
    </div>
  </main>
</template>

<style scoped>
  .product-page {
    max-width: 1000px;
    margin: 0 auto;
    padding: 32px 20px;
    font-family: sans-serif;
  }

  .back-link {
    display: inline-block;
    margin-bottom: 24px;
    color: #64748b;
    text-decoration: none;
    font-weight: 500;
  }

  .back-link:hover {
    color: #42b883;
  }

  .status-box {
    text-align: center;
    padding: 60px 20px;
    background-color: #f8fafc;
    border-radius: 12px;
    color: #64748b;
  }

  .product-detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: start;
    background-color: #ffffff;
    padding: 32px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
  }

  @media (max-width: 768px) {
    .product-detail {
      grid-template-columns: 1fr;
    }
  }

  .product-detail__image {
    width: 100%;
    border-radius: 8px;
    object-fit: cover;
    background-color: #f8fafc;
  }

  .product-detail__category {
    display: inline-block;
    font-size: 13px;
    color: #42b883;
    font-weight: 600;
    text-transform: capitalize;
    margin-bottom: 8px;
  }

  .product-detail__title {
    font-size: 26px;
    color: #0f172a;
    margin: 0 0 16px;
  }

  .product-detail__description {
    font-size: 16px;
    line-height: 1.6;
    color: #475569;
    margin-bottom: 24px;
  }

  .product-detail__price {
    font-size: 28px;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 24px;
  }

  .product-detail__button {
    padding: 12px 28px;
    background-color: #42b883;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .product-detail__button:hover {
    background-color: #33a06f;
  }

  .back-btn {
    display: inline-block;
    margin-top: 16px;
    padding: 10px 20px;
    background-color: #35495e;
    color: #ffffff;
    text-decoration: none;
    border-radius: 8px;
  }
</style>