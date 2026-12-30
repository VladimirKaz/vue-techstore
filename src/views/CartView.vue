<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()

const handleCheckout = () => {
  alert(`Заказ на сумму ${cartStore.totalPrice.toLocaleString('ru-RU')} ₽ успешно оформлен!`)
  cartStore.clearCart()
}
</script>

<template>
  <main class="cart-page">
    <h1 class="cart-page__title">Корзина</h1>

    <div v-if="cartStore.items.length === 0" class="cart-empty">
      <p>В вашей корзине пока нет товаров.</p>
      <RouterLink to="/" class="cart-empty__link">Перейти в каталог</RouterLink>
    </div>

    <div v-else class="cart-content">
      <ul class="cart-list">
        <li v-for="item in cartStore.items" :key="item.product.id" class="cart-item">
          <img :src="item.product.image" :alt="item.product.title" class="cart-item__img" />

          <div class="cart-item__info">
            <h3 class="cart-item__title">{{ item.product.title }}</h3>

            <span class="cart-item__price">
              {{ item.product.price.toLocaleString('ru-RU') }} ₽ / шт.
            </span>
          </div>

          <div class="cart-item__controls">
            <button
              type="button"
              class="qty-btn"
              @click="cartStore.updateQuantity(item.product.id, -1)"
            >
              −
            </button>
            <span class="qty-value">{{ item.quantity }}</span>
            <button
              type="button"
              class="qty-btn"
              @click="cartStore.updateQuantity(item.product.id, 1)"
            >
              +
            </button>
          </div>

          <div class="cart-item__total">
            {{ (item.product.price * item.quantity).toLocaleString('ru-RU') }} ₽
          </div>

          <button
            type="button"
            class="remove-btn"
            aria-label="Удалить товар"
            @click="cartStore.removeFromCart(item.product.id)"
          >
            ✕
          </button>
        </li>
      </ul>

      <div class="cart-summary">
        <div class="cart-summary__row">
          <span>Товаров:</span>
          <strong>{{ cartStore.totalCount }} шт.</strong>
        </div>
        <div class="cart-summary__row cart-summary__row--total">
          <span>Итого к оплате:</span>
          <strong>{{ cartStore.totalPrice.toLocaleString('ru-RU') }} ₽</strong>
        </div>
      </div>
    </div>

  </main>
</template>

<style scoped>
.cart-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 20px;
  font-family: sans-serif;
}

.cart-page__title {
  font-size: 28px;
  margin-bottom: 24px;
  color: #0f172a;
}

.cart-empty {
  text-align: center;
  padding: 60px 20px;
  background-color: #f8fafc;
  border-radius: 12px;
  color: #64748b;
}

.cart-empty__link {
  display: inline-block;
  margin-top: 16px;
  padding: 10px 20px;
  background-color: #42b883;
  color: #ffffff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
}

.cart-list {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background-color: #ffffff;
}

.cart-item__img {
  width: 72px;
  height: 54px;
  object-fit: cover;
  border-radius: 6px;
}

.cart-item__info {
  flex-grow: 1;
}

.cart-item__title {
  font-size: 16px;
  margin: 0 0 4px;
  color: #1e293b;
}

.cart-item__price {
  font-size: 13px;
  color: #64748b;
}

.cart-item__controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #cbd5e1;
  background-color: #f8fafc;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.qty-value {
  min-width: 20px;
  text-align: center;
  font-weight: 600;
}

.cart-item__total {
  min-width: 100px;
  text-align: right;
  font-weight: 700;
  color: #0f172a;
}

.remove-btn {
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  font-size: 16px;
  padding: 4px 8px;
}

.remove-btn:hover {
  color: #ef4444;
}

.cart-summary {
  padding: 24px;
  background-color: #f8fafc;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 16px;
  color: #334155;
}

.cart-summary__row--total {
  font-size: 20px;
  color: #0f172a;
  border-top: 1px solid #cbd5e1;
  padding-top: 12px;
  margin-bottom: 20px;
}

.cart-summary__actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.clear-btn {
  padding: 10px 18px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  color: #475569;
  border-radius: 8px;
  cursor: pointer;
}

.checkout-btn {
  padding: 10px 24px;
  background-color: #42b883;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}
</style>