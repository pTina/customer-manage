<script setup>
import { reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCustomerStore } from '@/stores/customer'
import ShareButton from '@/components/ShareButton.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import GroupBadge from '@/components/GroupBadge.vue'

const route = useRoute()
const store = useCustomerStore()
const form = ref(null)
const snapshot = ref(null)
const isEditing = ref(false)
const saved = ref(false)

function applyCustomer(customer) {
  form.value = customer ? reactive({ ...customer }) : null
  snapshot.value = customer ? { ...customer } : null
  isEditing.value = false
}

function isExpired(dateStr) {
  return Boolean(dateStr) && dateStr < new Date().toISOString().slice(0, 10)
}

function startEdit() {
  saved.value = false
  isEditing.value = true
}

function cancelEdit() {
  if (snapshot.value) form.value = reactive({ ...snapshot.value })
  isEditing.value = false
}

async function save() {
  const data = await store.updateCustomer(form.value.id, { ...form.value })
  applyCustomer(data)
  saved.value = true
  setTimeout(() => {
    saved.value = false
  }, 1500)
}

watch(
  () => route.params.id,
  async (id) => {
    saved.value = false
    try {
      const customer = await store.fetchCustomer(id)
      applyCustomer(customer)
    } catch {
      applyCustomer(null)
    }
  },
  { immediate: true }
)
</script>

<template>
  <section>
    <router-link to="/" class="mb-4 inline-block text-sm text-slate-500 hover:text-slate-800">← 목록</router-link>

    <p v-if="store.loading" class="text-sm text-slate-500">불러오는 중...</p>
    <p v-else-if="store.error" class="text-sm text-red-600">{{ store.error }}</p>

    <div v-else-if="form" class="rounded-lg border border-slate-200 bg-white p-5">
      <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-2xl font-bold text-slate-900">{{ form.name }}</h1>
        <div class="flex flex-wrap items-center gap-2">
          <ShareButton :token="form.shareToken" />
          <button
            v-if="!isEditing"
            type="button"
            class="rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            @click="startEdit"
          >
            편집
          </button>
        </div>
      </div>

      <form @submit.prevent="save">
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">이름</span>
            <input
              v-if="isEditing"
              v-model="form.name"
              required
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
            <p v-else class="py-1 text-slate-800">{{ form.name }}</p>
          </label>
          <div class="block text-sm">
            <span class="mb-1 block text-slate-600">그룹</span>
            <p class="py-1">
              <GroupBadge :group="form.group" />
              <span v-if="isEditing" class="ml-1 text-xs text-slate-400">변경 불가</span>
            </p>
          </div>
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">상태</span>
            <select
              v-if="isEditing"
              v-model="form.status"
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            >
              <option value="문의">문의</option>
              <option value="진행">진행</option>
              <option value="완료">완료</option>
            </select>
            <p v-else class="py-1"><StatusBadge :status="form.status" /></p>
          </label>
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">연락처</span>
            <input
              v-if="isEditing"
              v-model="form.phone"
              required
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
            <p v-else class="py-1 text-slate-800">{{ form.phone }}</p>
          </label>
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">이메일</span>
            <input
              v-if="isEditing"
              v-model="form.email"
              type="email"
              required
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
            <p v-else class="py-1 text-slate-800">{{ form.email }}</p>
          </label>
          <label class="block text-sm">
            <span class="mb-1 block text-slate-600">생일</span>
            <input
              v-if="isEditing"
              v-model="form.birthday"
              type="date"
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
            <p v-else class="py-1 text-slate-800">{{ form.birthday || '-' }}</p>
          </label>
          <label class="block text-sm sm:col-span-2">
            <span class="mb-1 block text-slate-600">마케팅 동의 만료일</span>
            <input
              v-if="isEditing"
              v-model="form.marketingConsentExpiresAt"
              type="date"
              class="w-full rounded-md border border-slate-200 px-3 py-2"
            />
            <p v-else class="py-1" :class="isExpired(form.marketingConsentExpiresAt) ? 'text-red-600' : 'text-slate-800'">
              {{ form.marketingConsentExpiresAt || '-' }}
            </p>
          </label>
        </div>

        <label class="mt-4 block text-sm">
          <span class="mb-1 block text-slate-600">내부 메모</span>
          <textarea
            v-if="isEditing"
            v-model="form.memo"
            rows="3"
            class="w-full rounded-md border border-slate-200 px-3 py-2"
          />
          <p v-else class="whitespace-pre-wrap py-1 text-slate-800">{{ form.memo || '-' }}</p>
        </label>

        <div class="mt-4 rounded-md bg-slate-50 p-3 text-sm">
          <p class="mb-1 font-medium text-slate-700">고객이 남긴 메모</p>
          <p class="text-slate-600">{{ form.customerNote || '아직 없습니다.' }}</p>
        </div>

        <p v-if="saved" class="mt-3 text-sm text-emerald-600">저장되었습니다.</p>

        <div v-if="isEditing" class="mt-5 flex justify-end gap-2">
          <button type="button" class="rounded-md px-3 py-2 text-sm text-slate-600" @click="cancelEdit">취소</button>
          <button type="submit" class="rounded-md bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-500">
            저장
          </button>
        </div>
      </form>
    </div>
  </section>
</template>
