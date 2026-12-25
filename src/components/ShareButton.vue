<script setup>
import { ref } from 'vue'
import { shareUrl } from '@/utils/shareToken'

const props = defineProps({
  token: { type: String, required: true }
})

const copied = ref(false)

async function copy() {
  await navigator.clipboard.writeText(shareUrl(props.token))
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 1500)
}
</script>

<template>
  <button
    type="button"
    class="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
    @click="copy"
  >
    {{ copied ? '복사됨' : 'URL 공유' }}
  </button>
</template>
