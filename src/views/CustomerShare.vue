<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCustomerStore } from '@/stores/customer'

const route = useRoute()
const store = useCustomerStore()
const note = ref('')
const sent = ref(false)

const customer = computed(() => store.current)

async function load() {
  sent.value = false
  try {
    const data = await store.fetchByToken(route.params.token)
    note.value = data?.customerNote || ''
  } catch {
    note.value = ''
  }
}

async function submit() {
  if (!customer.value) return
  await store.updateCustomer(customer.value.id, {
    ...customer.value,
    customerNote: note.value
  })
  sent.value = true
}

onMounted(load)
watch(() => route.params.token, load)
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-100 p-4">
    <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-sm">
      <p v-if="store.loading" class="text-sm text-slate-500">불러오는 중...</p>
      <p v-else-if="!customer" class="text-sm text-slate-500">유효하지 않은 링크입니다.</p>

      <template v-else>
        <p class="text-sm text-slate-500">고객 페이지</p>
        <h1 class="mt-1 text-2xl font-bold text-slate-900">{{ customer.name }} 님</h1>
        <p class="mt-3 text-sm text-slate-600">상태: {{ customer.status }}</p>
        <p class="mt-1 text-sm text-slate-600">연락처: {{ customer.phone }}</p>
        <p class="mt-1 text-sm text-slate-600">이메일: {{ customer.email }}</p>
        <p class="mt-1 text-sm text-slate-600">생일: {{ customer.birthday || '-' }}</p>

        <form class="mt-5" @submit.prevent="submit">
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">요청 / 메모</span>
            <textarea
              v-model="note"
              rows="4"
              placeholder="남기고 싶은 내용을 적어주세요."
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
          </label>
          <p v-if="sent" class="mt-2 text-sm text-emerald-600">전달되었습니다.</p>
          <button
            type="submit"
            class="mt-3 w-full rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            보내기
          </button>
        </form>
      </template>
    </div>
  </div>
</template>
