<template>
  <div class="flex flex-col gap-4">
    <Scrollbar style="max-height: 400px;" class="px-3">
      <div
        v-for="product in productStore.allProducts"
        :key="product.id"
        class="border border-gray-200 dark:border-gray-700 rounded m-2 p-4 bg-white dark:bg-gray-800"
      >
        <!-- Product Image with Tag -->
        <div class="mb-4 relative">
          <img
            src="@/assets/images/product/brown-purse.jpg"
            :alt="product.name"
            class="w-full rounded"
          />
        </div>

        <!-- Product Name -->
        <!-- <div class="mb-4 font-medium text-gray-800 dark:text-gray-200">{{ product.name }}</div> -->

        <!-- Price + Buttons -->
        <div class="flex justify-between gap-1 items-center">
          <div class="font-semibold text-lg text-gray-900 dark:text-gray-100">
            ${{ product.price }}
          </div>
          <div class="flex gap-1">
            <n-button size="small" tertiary circle>
              <i class="pi pi-heart"></i>
            </n-button>
            <n-button size="small" circle>
              <i class="pi pi-shopping-cart"></i>
            </n-button>
          </div>
        </div>
      </div>
    </Scrollbar>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '@/stores/product'
import { NButton } from 'naive-ui'
import Scrollbar from 'naive-ui/es/scrollbar/src/Scrollbar'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})

</script>
