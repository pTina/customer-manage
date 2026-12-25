<script setup>
const pages = [
  {
    title: '컴포넌트',
    path: '/publ/components',
    file: 'src/publ/PublComponents.vue',
    status: '작업 중'
  }
]
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold text-slate-900">퍼블 페이지</h1>
    <p class="mt-2 text-sm text-slate-500">디자인 시안을 마크업한 뒤, 개발은 `src/views`로 옮깁니다.</p>

    <ul class="mt-6 divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
      <li v-for="page in pages" :key="page.path">
        <router-link :to="page.path" class="flex items-center justify-between px-4 py-3 hover:bg-slate-50">
          <div>
            <p class="font-medium text-slate-900">{{ page.title }}</p>
            <p class="text-sm text-slate-500">{{ page.file }}</p>
          </div>
          <span class="text-sm text-slate-400">{{ page.status }}</span>
        </router-link>
      </li>
    </ul>
  </section>
</template>
