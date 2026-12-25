<script setup>
import StatusBadge from '@/components/StatusBadge.vue'
import GroupBadge from '@/components/GroupBadge.vue'
import ShareButton from '@/components/ShareButton.vue'
import PublCodeBlock from '@/publ/PublCodeBlock.vue'
import { CUSTOMER_GROUPS } from '@/constants/groups'

const groups = CUSTOMER_GROUPS

const statusCode = `import StatusBadge from '@/components/StatusBadge.vue'

<StatusBadge status="문의" />
<StatusBadge status="진행" />
<StatusBadge status="완료" />`

const groupCode = `import GroupBadge from '@/components/GroupBadge.vue'

<GroupBadge group="그룹 A" />
<GroupBadge group="그룹 B" />
<GroupBadge group="그룹 C" />`

const shareCode = `import ShareButton from '@/components/ShareButton.vue'

<ShareButton :token="customer.shareToken" />`
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold text-slate-900">컴포넌트</h1>
    <p class="mt-2 text-sm text-slate-500">실제 앱에서 쓰는 컴포넌트 미리보기입니다. 파일은 `src/components`에 있습니다.</p>

    <article class="mt-6 rounded-lg border border-slate-200 bg-white p-5">
      <h2 class="font-semibold text-slate-900">StatusBadge</h2>
      <p class="mt-1 text-sm text-slate-500">src/components/StatusBadge.vue · props: status (문의 | 진행 | 완료)</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <StatusBadge status="문의" />
        <StatusBadge status="진행" />
        <StatusBadge status="완료" />
      </div>
      <PublCodeBlock :code="statusCode" />
    </article>

    <article class="mt-4 rounded-lg border border-slate-200 bg-white p-5">
      <h2 class="font-semibold text-slate-900">GroupBadge</h2>
      <p class="mt-1 text-sm text-slate-500">src/components/GroupBadge.vue · props: group (그룹 A | 그룹 B | 그룹 C)</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <GroupBadge v-for="group in groups" :key="group" :group="group" />
      </div>
      <PublCodeBlock :code="groupCode" />
    </article>

    <article class="mt-4 rounded-lg border border-slate-200 bg-white p-5">
      <h2 class="font-semibold text-slate-900">ShareButton</h2>
      <p class="mt-1 text-sm text-slate-500">src/components/ShareButton.vue · props: token (고객 shareToken)</p>
      <div class="mt-4">
        <ShareButton token="preview" />
      </div>
      <PublCodeBlock :code="shareCode" />
    </article>
  </section>
</template>
