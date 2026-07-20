<script setup lang="ts">
import type { Product } from '~/composables/useProducts'

defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()
</script>

<template>
  <div class="flex items-center justify-between border rounded-lg p-4">
    <span>
      {{ product.name }}
    </span>

    <UButton
      color="error"
      variant="soft"
      @click="emit('delete', product.id)"
    >
      Delete
    </UButton>
  </div>
</template>
