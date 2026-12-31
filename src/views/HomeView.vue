<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue';
  import { fetchProducts } from '@/services/productService'
  import { useCartStore } from '@/stores/cartStore';
  import ProductCard from '@/components/ProductCard.vue';
  import type { Product } from '@/types/product';

  const cartStore = useCartStore()

  // Состояние данных, загрузки и ошибок
  const products = ref<Product[]>([])
  const isLoading = ref(true)
  const error = ref<string | null>(null)

  // Состояние фильтров  
  const searchQuery = ref('')
  const selectedCategory = ref('Все')

  // Загружаем товары при монтировании компонента на экран
  const loadProducts = async () => {
    isLoading.value = true
    error.value = null

    try {
      products.value = await fetchProducts()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Не удалось загрузить товары'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    loadProducts()
  })

  // Автоматически собираем уникальные категории из загруженных товаров
  const categories = computed(() => {
    const uniqueCategories = new Set(products.value.map((p) => p.category))
    return ['Все', ...uniqueCategories]
  })

  const filteredProducts = computed(() => {
    return products.value.filter((product) => {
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

    <!-- Состояние загрузки -->
    <div v-if="isLoading" class="status-box">
      <p>Загрузка товаров с сервера...</p>
    </div>

    <!-- Состояние ошибки -->
    <div v-else-if="error" class="status-box status-box--error">
      <p>{{ error }}</p>
      <button type="button" class="action-btn" @click="loadProducts">
        Попробовать снова
      </button>
    </div>

    <!-- Успешная загрузка -->
    <template v-else>
      <secnion class="filters">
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
      </secnion>

      <div v-if="filteredProducts.length > 0" class="catalog-grid">
        <ProductCard
          v-for="item in filteredProducts"
          :key="item.id"
          :product="item"
          @add-to-cart="handleAddToCart"
        />
      </div>

      <div v-else class="status-box">
        <p>По вашему запросу ничего не найдено.</p>
        <button type="button" class="action-btn" @click="resetFilters">
          Сбросить фильтры
        </button>
      </div>
    </template>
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

.status-box {
  text-align: center;
  padding: 60px 20px;
  background-color: #f8fafc;
  border-radius: 12px;
  color: #475569;
  font-size: 16px;
}

.status-box--error {
  background-color: #fef2f2;
  color: #b91c1c;
}

.action-btn {
  margin-top: 14px;
  padding: 10px 18px;
  background-color: #35495e;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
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
  text-transform: capitalize;
  transition: all 0.2s;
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
</style>