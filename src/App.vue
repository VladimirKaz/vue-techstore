<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__logo">TechStore</RouterLink>

      <nav class="app-header__nav">
        <RouterLink to="/" class="nav-link">Каталог</RouterLink>
        <RouterLink to="/cart" class="nav-link cart-link">
          Корзина
          <span v-if="cartStore.totalCount > 0" class="cart-badge">
            {{ cartStore.totalCount }}
          </span>
        </RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
  .app-header {
  background-color: #35495e;
  color: #ffffff;
  font-family: sans-serif;
}

.app-header__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-header__logo {
  font-size: 20px;
  font-weight: 700;
  color: #42b883;
  text-decoration: none;
}

.app-header__nav {
  display: flex;
  gap: 24px;
  align-items: center;
}

.nav-link {
  color: #e2e8f0;
  text-decoration: none;
  font-weight: 500;
}

.nav-link.router-link-active {
  color: #ffffff;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cart-badge {
  background-color: #42b883;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 12px;
}
</style>
