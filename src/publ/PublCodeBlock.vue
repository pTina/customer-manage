<script setup>
import { ref } from 'vue'

const props = defineProps({
  code: { type: String, required: true }
})

const copied = ref(false)

async function copy() {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <div class="mt-4">
    <div class="mb-2 flex items-center justify-between">
      <p class="text-xs font-medium text-slate-500">사용 예시</p>
      <button
        type="button"
        class="text-xs text-slate-500 hover:text-slate-800"
        @click="copy"
      >
        {{ copied ? '복사됨' : '복사' }}
      </button>
    </div>
    <pre class="overflow-x-auto rounded-md bg-slate-900 p-4 text-sm leading-6 text-slate-100"><code>{{ code }}</code></pre>
  </div>
</template>
