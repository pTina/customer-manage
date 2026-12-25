<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showAppHeader = computed(() => route.name !== 'share' && !route.path.startsWith('/publ'))
</script>

<template>
  <div class="min-h-screen">
    <header v-if="showAppHeader" class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex h-14 max-w-5xl items-center px-4">
        <router-link to="/" class="text-lg font-semibold text-slate-900">고객 관리</router-link>
      </div>
    </header>
    <main :class="showAppHeader ? 'mx-auto max-w-5xl px-4 py-6' : ''">
      <router-view />
    </main>
  </div>
</template>
