<template>
  <div>
    <div v-if="categoryStore.loading" class="text-center py-4">Loading categories...</div>

    <div v-else class="overflow-x-auto flex space-x-4 py-2 scrollbar-hide">
      <div
        v-for="category in categoryStore.categories"
        :key="category.id"
        class="flex-shrink-0 flex flex-col items-center p-2 bg-white dark:bg-gray-800 rounded-lg shadow-md w-20"
      >
        <img
          src="@/assets/images/product/brown-purse.jpg"
          :alt="category.name"
          class="w-16 h-16 object-cover rounded-full"
        />
        <p class="mt-2 text-sm text-center text-gray-700 dark:text-gray-300">
          {{ category.name }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCategoryStore } from '@/stores/category'

const categoryStore = useCategoryStore()

onMounted(() => {
  categoryStore.fetchCategories()
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
