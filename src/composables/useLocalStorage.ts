import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  // 1. Читаем начальное значение из браузера
  const loadValue = (): T => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? (JSON.parse(saved) as T) : defaultValue
    } catch (error) {
      console.error(`Ошибка чтения ключа "${key}" из localStorage:`, error)
      return defaultValue
    }
  }

  // 2. Создаём реактивную переменную (используем as Ref<T> для корректной работы с дженериками)
  const data = ref<T>(loadValue()) as Ref<T>

  // 3. Автоматически сохраняем при любых изменениях
  watch(
    data,
    (newValue) => {
      try {
        localStorage.setItem(key, JSON.stringify(newValue))
      } catch (error) {
        console.error(`Ошибка записи ключа "${key}" в localStorage:`, error)
      }
    },
    { deep: true },
  )

  return data
}