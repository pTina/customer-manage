<template>
  <div class="min-h-screen bg-slate-50">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <router-link to="/publ" class="text-lg font-semibold text-slate-900">퍼블</router-link>
        <nav class="flex items-center gap-4 text-sm">
          <router-link to="/publ" class="text-slate-600 hover:text-slate-900">페이지</router-link>
          <router-link to="/publ/components" class="text-slate-600 hover:text-slate-900">컴포넌트</router-link>
          <router-link to="/" class="text-slate-400 hover:text-slate-700">앱으로</router-link>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-5xl px-4 py-6">
      <router-view />
    </main>
  </div>
</template>
