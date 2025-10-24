<script setup lang="ts">
import { ref } from 'vue'
import { NCard, NButton } from 'naive-ui'
import CategoryList from '@/components/CategoryList.vue'
import ProductList from '@/components/ProductList.vue'

const goldPrice = ref(111080000)
</script>

<template>
  <div class="flex h-full flex-col justify-between items-center p-4 space-y-6 bg-gray-50 dark:bg-gray-900 max-h-screen">

    <!-- Gold Price Card -->
    <NCard class="w-full max-w-md text-center p-0">
      <div class="text-sm text-gray-700 dark:text-gray-300 p-0">
        قیمت لحظه‌ای هر گرم طلا 18 عیار (ریال)
      </div>
      <div class="text-xl font-bold mt-1">
        {{ goldPrice.toLocaleString() }}
      </div>
    </NCard>

    <!-- Category Carousel -->
    <div class="w-full max-w-md">
      <div class="flex justify-between items-center mb-2">
        <div class="text-md text-gray-700 dark:text-gray-300">دسته‌بندی</div>
        <i class="pi pi-shopping-cart text-gray-600 dark:text-gray-300"></i>
      </div>

      <CategoryList />
    </div>

    <!-- Popular Products -->
    <div class="w-full max-w-md">
      <div class="text-md text-gray-700 dark:text-gray-300 mb-2">محبوب‌ترین‌ها</div>

      <ProductList />
    </div>

    <!-- View All Button -->
    <NButton
      class="w-full max-w-md mt-4"
      type="info"
      
    >
      مشاهده همه محصولات
    </NButton>
  </div>
</template>
