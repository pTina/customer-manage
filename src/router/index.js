import { createRouter, createWebHistory } from 'vue-router'
import CustomerList from '@/views/CustomerList.vue'
import CustomerDetail from '@/views/CustomerDetail.vue'
import CustomerShare from '@/views/CustomerShare.vue'
import PublLayout from '@/publ/PublLayout.vue'
import PublHome from '@/publ/PublHome.vue'
import PublComponents from '@/publ/PublComponents.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'list', component: CustomerList },
    { path: '/customers/:id', name: 'detail', component: CustomerDetail },
    { path: '/c/:token', name: 'share', component: CustomerShare },
    {
      path: '/publ',
      component: PublLayout,
      children: [
        { path: '', name: 'publ', component: PublHome },
        { path: 'components', name: 'publ-components', component: PublComponents }
      ]
    }
  ]
})

export default router
