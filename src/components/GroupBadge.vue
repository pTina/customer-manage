<script setup>
import { computed } from 'vue'

const props = defineProps({
  group: { type: String, default: '' }
})

const tone = computed(() => {
  if (props.group === '그룹 A') return 'bg-amber-50 text-amber-700'
  if (props.group === '그룹 B') return 'bg-sky-50 text-sky-700'
  if (props.group === '그룹 C') return 'bg-violet-50 text-violet-700'
  return 'bg-slate-100 text-slate-600'
})
</script>

<template>
  <span class="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium" :class="tone">
    {{ group }}
  </span>
</template>
