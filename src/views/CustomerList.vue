<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useCustomerStore } from '@/stores/customer'
import { CUSTOMER_GROUPS } from '@/constants/groups'
import StatusBadge from '@/components/StatusBadge.vue'
import GroupBadge from '@/components/GroupBadge.vue'
import ShareButton from '@/components/ShareButton.vue'

const store = useCustomerStore()
const query = ref('')
const selectedGroup = ref('all')
const showForm = ref(false)
const form = reactive({
  name: '',
  phone: '',
  email: '',
  status: '문의',
  birthday: '',
  marketingConsentExpiresAt: ''
})

const groupTabs = computed(() => {
  const counts = store.customers.reduce((acc, item) => {
    acc[item.group] = (acc[item.group] || 0) + 1
    return acc
  }, {})
  return [
    { value: 'all', label: '전체', count: store.customers.length },
    ...CUSTOMER_GROUPS.map((group) => ({
      value: group,
      label: group,
      count: counts[group] || 0
    }))
  ]
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return store.customers.filter((item) => {
    const inGroup = selectedGroup.value === 'all' || item.group === selectedGroup.value
    if (!inGroup) return false
    if (!q) return true
    return [item.name, item.phone, item.email, item.group].some((value) =>
      String(value).toLowerCase().includes(q)
    )
  })
})

function isExpired(dateStr) {
  return Boolean(dateStr) && dateStr < new Date().toISOString().slice(0, 10)
}

function openForm() {
  form.name = ''
  form.phone = ''
  form.email = ''
  form.status = '문의'
  form.birthday = ''
  form.marketingConsentExpiresAt = ''
  showForm.value = true
}

async function submit() {
  await store.createCustomer({ ...form })
  showForm.value = false
}

onMounted(() => {
  store.fetchCustomers().catch(() => {})
})
</script>

<template>
  <section>
    <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-slate-900">고객 목록</h1>
      <button
        type="button"
        class="rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
        @click="openForm"
      >
        고객 추가
      </button>
    </div>

    <div class="mb-4 flex flex-wrap gap-2">
      <button
        v-for="tab in groupTabs"
        :key="tab.value"
        type="button"
        class="rounded-md px-3 py-1.5 text-sm"
        :class="selectedGroup === tab.value ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'"
        @click="selectedGroup = tab.value"
      >
        {{ tab.label }}
        <span class="ml-1 opacity-70">{{ tab.count }}</span>
      </button>
    </div>

    <input
      v-model="query"
      type="search"
      placeholder="이름, 연락처, 이메일 검색"
      class="mb-4 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-400"
    />

    <p v-if="store.error" class="mb-4 text-sm text-red-600">{{ store.error }}</p>
    <p v-else-if="store.loading" class="mb-4 text-sm text-slate-500">불러오는 중...</p>

    <div class="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-slate-500">
          <tr>
            <th class="px-4 py-3 font-medium">이름</th>
            <th class="px-4 py-3 font-medium">그룹</th>
            <th class="px-4 py-3 font-medium">연락처</th>
            <th class="hidden px-4 py-3 font-medium lg:table-cell">생일</th>
            <th class="hidden px-4 py-3 font-medium md:table-cell">마케팅 동의 만료</th>
            <th class="px-4 py-3 font-medium">상태</th>
            <th class="px-4 py-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!filtered.length && !store.loading">
            <td colspan="7" class="px-4 py-10 text-center text-slate-400">고객이 없습니다.</td>
          </tr>
          <tr
            v-for="customer in filtered"
            :key="customer.id"
            class="border-t border-slate-100 hover:bg-slate-50"
          >
            <td class="px-4 py-3">
              <router-link :to="`/customers/${customer.id}`" class="font-medium text-slate-900 hover:text-indigo-600">
                {{ customer.name }}
              </router-link>
            </td>
            <td class="px-4 py-3"><GroupBadge :group="customer.group" /></td>
            <td class="px-4 py-3 text-slate-600">{{ customer.phone }}</td>
            <td class="hidden px-4 py-3 text-slate-600 lg:table-cell">{{ customer.birthday || '-' }}</td>
            <td class="hidden px-4 py-3 md:table-cell" :class="isExpired(customer.marketingConsentExpiresAt) ? 'text-red-600' : 'text-slate-600'">
              {{ customer.marketingConsentExpiresAt || '-' }}
            </td>
            <td class="px-4 py-3"><StatusBadge :status="customer.status" /></td>
            <td class="px-4 py-3 text-right">
              <ShareButton :token="customer.shareToken" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showForm" class="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/40 p-4" @click.self="showForm = false">
      <form class="w-full max-w-md rounded-lg bg-white p-5 shadow-lg" @submit.prevent="submit">
        <h2 class="mb-4 text-lg font-semibold">고객 추가</h2>
        <label class="mb-3 block text-sm">
          <span class="mb-1 block text-slate-600">이름</span>
          <input v-model="form.name" required class="w-full rounded-md border border-slate-200 px-3 py-2" />
        </label>
        <label class="mb-3 block text-sm">
          <span class="mb-1 block text-slate-600">연락처</span>
          <input v-model="form.phone" required class="w-full rounded-md border border-slate-200 px-3 py-2" />
        </label>
        <label class="mb-3 block text-sm">
          <span class="mb-1 block text-slate-600">이메일</span>
          <input v-model="form.email" type="email" required class="w-full rounded-md border border-slate-200 px-3 py-2" />
        </label>
        <label class="mb-3 block text-sm">
          <span class="mb-1 block text-slate-600">상태</span>
          <select v-model="form.status" class="w-full rounded-md border border-slate-200 px-3 py-2">
            <option value="문의">문의</option>
            <option value="진행">진행</option>
            <option value="완료">완료</option>
          </select>
        </label>
        <label class="mb-3 block text-sm">
          <span class="mb-1 block text-slate-600">생일</span>
          <input v-model="form.birthday" type="date" class="w-full rounded-md border border-slate-200 px-3 py-2" />
        </label>
        <label class="mb-4 block text-sm">
          <span class="mb-1 block text-slate-600">마케팅 동의 만료일</span>
          <input v-model="form.marketingConsentExpiresAt" type="date" class="w-full rounded-md border border-slate-200 px-3 py-2" />
        </label>
        <div class="flex justify-end gap-2">
          <button type="button" class="rounded-md px-3 py-2 text-sm text-slate-600" @click="showForm = false">취소</button>
          <button type="submit" class="rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white">저장</button>
        </div>
      </form>
    </div>
  </section>
</template>
