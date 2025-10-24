// stores/product.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Product = {
  id: number
  name: string
  price: number
  image: string
  categoryId: number
  inventoryStatus: 'INSTOCK' | 'LOWSTOCK' | 'OUTOFSTOCK'
}

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)

  const allProducts = products
  const productsByCategory = (catId: number) => products.value.filter(p => p.categoryId === catId)

  async function fetchProducts() {
    loading.value = true
    try {
      // simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      products.value = [
        { id: 1, name: 'دستبندها', price: 150, image: '/images/products/necklace.jpg', categoryId: 1, inventoryStatus: 'INSTOCK' },
        { id: 2, name: 'دستبندها', price: 200, image: '/images/products/ring.jpg', categoryId: 2, inventoryStatus: 'LOWSTOCK' },
        { id: 3, name: 'دستبندها', price: 120, image: '/images/products/earrings.jpg', categoryId: 3, inventoryStatus: 'INSTOCK' },
        { id: 4, name: 'دستبندها', price: 90, image: '/images/products/bracelet.jpg', categoryId: 4, inventoryStatus: 'OUTOFSTOCK' },
        { id: 5, name: 'دستبندها', price: 300, image: '/images/products/watch.jpg', categoryId: 5, inventoryStatus: 'INSTOCK' },
        { id: 6, name: 'دستبندها', price: 75, image: '/images/products/brooch.jpg', categoryId: 6, inventoryStatus: 'LOWSTOCK' },
      ]
    } catch (err) {
      console.error('Failed to fetch products:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    loading,
    allProducts,
    productsByCategory,
    fetchProducts,
  }
})
