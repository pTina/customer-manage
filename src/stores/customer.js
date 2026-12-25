import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api/client'
import { pickRandomGroup } from '@/constants/groups'
import { createShareToken } from '@/utils/shareToken'

export const useCustomerStore = defineStore('customer', () => {
  const customers = ref([])
  const current = ref(null)
  const loading = ref(false)
  const error = ref('')

  async function fetchCustomers() {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/customers')
      customers.value = data
    } catch (err) {
      error.value = '고객 목록을 불러오지 못했습니다.'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchCustomer(id) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get(`/customers/${id}`)
      current.value = data
      return data
    } catch (err) {
      error.value = '고객 정보를 불러오지 못했습니다.'
      current.value = null
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchByToken(token) {
    loading.value = true
    error.value = ''
    try {
      const { data } = await api.get('/customers', { params: { shareToken: token } })
      current.value = data[0] || null
      return current.value
    } catch (err) {
      error.value = '공유 페이지를 불러오지 못했습니다.'
      current.value = null
      throw err
    } finally {
      loading.value = false
    }
  }

  function lockedGroup(id, fallback) {
    if (current.value && String(current.value.id) === String(id)) return current.value.group
    const found = customers.value.find((item) => String(item.id) === String(id))
    return found?.group || fallback || pickRandomGroup()
  }

  async function createCustomer(payload) {
    const body = {
      ...payload,
      memo: payload.memo || '',
      customerNote: '',
      birthday: payload.birthday || '',
      marketingConsentExpiresAt: payload.marketingConsentExpiresAt || '',
      group: pickRandomGroup(),
      shareToken: createShareToken(),
      createdAt: new Date().toISOString().slice(0, 10)
    }
    const { data } = await api.post('/customers', body)
    customers.value.unshift(data)
    return data
  }

  async function updateCustomer(id, payload) {
    const body = {
      ...payload,
      group: lockedGroup(id, payload.group)
    }
    const { data } = await api.put(`/customers/${id}`, body)
    current.value = data
    const index = customers.value.findIndex((item) => String(item.id) === String(id))
    if (index !== -1) customers.value[index] = data
    return data
  }

  return {
    customers,
    current,
    loading,
    error,
    fetchCustomers,
    fetchCustomer,
    fetchByToken,
    createCustomer,
    updateCustomer
  }
})
