<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true }
})

const tone = computed(() => {
  if (props.status === '진행') return 'bg-indigo-50 text-indigo-700'
  if (props.status === '완료') return 'bg-emerald-50 text-emerald-700'
  return 'bg-slate-100 text-slate-600'
})
</script>

<template>
  <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" :class="tone">
    {{ status }}
  </span>
</template>
