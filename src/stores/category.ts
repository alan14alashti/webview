// stores/category.ts
import { defineStore } from 'pinia'
import { ref } from 'vue';

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<{ id: number; name: string; image: string }[]>([])
  const loading = ref(false)

  async function fetchCategories() {
    loading.value = true
    try {
      // simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // hard-coded JSON data
      categories.value = [
        { id: 1, name: 'انگشترها', image: '/images/categories/necklaces.jpg' },
        { id: 2, name: 'انگشترها', image: '/images/categories/rings.jpg' },
        { id: 3, name: 'انگشترها', image: '/images/categories/earrings.jpg' },
        { id: 4, name: 'انگشترها', image: '/images/categories/bracelets.jpg' },
        { id: 5, name: 'دستبندها', image: '/images/categories/watches.jpg' },
        { id: 6, name: 'دستبندها', image: '/images/categories/brooches.jpg' },
      ]
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    categories,
    loading,
    fetchCategories
  }
})
