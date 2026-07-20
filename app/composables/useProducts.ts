import { ref, watch, onMounted } from 'vue'

export interface Product {
  id: number
  name: string
}

const STORAGE_KEY = 'products'

const products = ref<Product[]>([])
const initialized = ref(false)

export function useProducts() {
  const load = () => {
    if (!import.meta.client || initialized.value) return

    const data = localStorage.getItem(STORAGE_KEY)

    if (data) {
      products.value = JSON.parse(data)
    }

    initialized.value = true
  }

  const save = () => {
    if (!import.meta.client) return

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(products.value)
    )
  }

  const addProduct = (name: string) => {
    const value = name.trim()

    if (!value) return

    products.value.push({
      id: Date.now(),
      name: value
    })
  }

  const deleteProduct = (id: number) => {
    products.value = products.value.filter(
      product => product.id !== id
    )
  }

  onMounted(load)

  watch(
    products,
    save,
    {
      deep: true
    }
  )

  return {
    products,
    addProduct,
    deleteProduct
  }
}
