<script setup lang="ts">
import { ref, computed } from 'vue';
import { useCartStore } from '@/stores/cartStore';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard.vue';
import type { Product } from '@/types/product';

const cartStore = useCartStore()

const searchQuery = ref('');
const selectedCategory = ref('Все');

const categories = ['Все', 'Мониторы', 'Периферия', 'Аксессуары']

const filteredProducts = computed(() => {
  return products.filter((product) => {
    const matchesCategory = 
      selectedCategory.value === 'Все' || product.category === selectedCategory.value
    
    const query = searchQuery.value.trim().toLowerCase()
    const matchesSearch = product.title.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })
})

const handleAddToCart = (product: Product ) => {
  cartStore.addToCart(product)
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'Все'
}
</script>

<template>
  <main class="catalog-page">
    <h1 class="catalog-page__title">Каталог товаров</h1>

    <section class="filters">
      <input 
        v-model="searchQuery"
        type="text"
        placeholder="Поиск по названию..."
        class="filters__search"
      />

      <div class="filters__categories">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="filters__btn"
          :class="{ 'filters__btn--active': selectedCategory === category }"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>
    </section>

    <div v-if="filteredProducts.length > 0" class="catalog-grid">
      <ProductCard
        v-for="item in filteredProducts"
        :key="item.id"
        :product="item"
        @addToCart="handleAddToCart"
      />
    </div>

    <div v-else class="empty-state">
      <p>По вашему запросу ничего не найдено.</p>
      <button type="button" class="empty-state__btn" @click="resetFilters">
        Сбросить фильтры
      </button>
    </div>
  </main>
</template>

<style scoped>
.catalog-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px;
  font-family: sans-serif;
}

.catalog-page__title {
  font-size: 28px;
  margin-bottom: 24px;
  color: #0f172a;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.filters__search {
  flex: 1 1 260px;
  max-width: 360px;
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.filters__search:focus {
  border-color: #42b883;
}

.filters__categories {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filters__btn {
  padding: 8px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 20px;
  background-color: #ffffff;
  color: #334155;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.filters__btn:hover {
  border-color: #42b883;
}

.filters__btn--active {
  background-color: #42b883;
  border-color: #42b883;
  color: #ffffff;
  font-weight: 500;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 48px 20px;
  color: #64748b;
}

.empty-state__btn {
  margin-top: 12px;
  padding: 8px 16px;
  background-color: #35495e;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>