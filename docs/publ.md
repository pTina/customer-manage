# 퍼블 작업

디자인 → 퍼블 → 개발 순서로 작업할 때 쓰는 영역입니다.

- 퍼블 화면: `src/publ`
- 실제 앱 화면: `src/views`
- 공통 컴포넌트: `src/components`

미리보기: http://localhost:5173/publ

## 진행 방법

1. 시안을 `src/publ`에 마크업합니다.
2. `/publ`에서 확인합니다.
3. 개발 단계에서 `src/views`, `src/components`로 옮깁니다.

컴포넌트 사용 예시는 http://localhost:5173/publ/components 에서 복사할 수 있습니다.

```js
import StatusBadge from '@/components/StatusBadge.vue'
import GroupBadge from '@/components/GroupBadge.vue'
import ShareButton from '@/components/ShareButton.vue'
```

```html
<StatusBadge status="진행" />
<GroupBadge group="그룹 A" />
<ShareButton :token="customer.shareToken" />
```
