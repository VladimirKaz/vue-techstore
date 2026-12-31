<script setup lang="ts">
  import type { Product } from '@/types/product';
import { RouterLink } from 'vue-router';

  defineProps<{ 
    product: Product 
  }>()

  const emit = defineEmits<{
    addToCart: [product: Product]
  }>()
</script>

<template>
  <arcticle class="product-card">
    <RouterLink :to="`/product/${product.id}`" class="product-card__link">
      <img :src="product.image" :alt="product.title" class="product-card__image" >
    </RouterLink>

    <div class="product-card__body">
      <span class="product-card__category">{{ product.category }}</span>
      <h3 class="product-card__title">{{ product.title }}</h3>

      <div class="product-card__footer">
        <span class="product-card__price">
          {{ product.price.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB' }) }}
        </span>

        <button 
          class="product-card__button"
          type="button"
          @click="emit('addToCart', product)"
        >
          В корзину
        </button>
      </div>
    </div>
  </arcticle>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  background-color: #ffffff;
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

.product-card__image {
  width: 100%;
  height: 180px;
  object-fit: cover;
  background-color: #f8fafc;
}

.product-card__body {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: 16px;
}

.product-card__category {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 6px;
}

.product-card__title {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 16px;
  flex-grow: 1;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-card__price {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}

.product-card__link {
  display: block;
}

.product-card__title-link {
  text-decoration: none;
  color: inherit;
  flex-grow: 1;
}

.product-card__title-link:hover .product-card__title {
  color: #42b883;
}

.product-card__button {
  padding: 8px 14px;
  background-color: #42b883;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.product-card__button:hover {
  background-color: #33a06f;
}

</style>