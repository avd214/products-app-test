<script setup lang="ts">
const name = ref('')

const {
  products,
  addProduct,
  deleteProduct
} = useProducts()

const submit = () => {
  addProduct(name.value)
  name.value = ''
}
</script>

<template>
  <UContainer class="max-w-xl py-10">
    <h1 class="text-3xl font-bold mb-6">
      Products
    </h1>

    <div class="flex gap-3 mb-6">
      <UInput
        v-model="name"
        class="flex-1"
        placeholder="Product name"
        @keyup.enter="submit"
      />

      <UButton @click="submit">
        Add
      </UButton>
    </div>

    <div class="space-y-3">
      <ProductItem
        v-for="product in products"
        :key="product.id"
        :product="product"
        @delete="deleteProduct"
      />
    </div>
  </UContainer>
</template>
