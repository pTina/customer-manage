# 파일 구조

고객 관리 프론트엔드(Vue 3 + Vite)와 json-server 데이터 파일 구성입니다.

```
customer-manage/
├── docs/                      프로젝트 문서
│   ├── README.md              문서 목록
│   ├── file-structure.md      이 파일
│   └── publ.md                퍼블 작업 방식
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── client.js          axios 인스턴스 (baseURL: /api)
│   ├── components/
│   │   ├── GroupBadge.vue     그룹 배지
│   │   ├── ShareButton.vue    고객 공유 URL 복사
│   │   └── StatusBadge.vue    상태 배지
│   ├── constants/
│   │   └── groups.js          그룹 목록, 임의 그룹 지정
│   ├── publ/                  퍼블 미리보기 (앱과 분리)
│   │   ├── PublLayout.vue
│   │   ├── PublHome.vue
│   │   ├── PublComponents.vue
│   │   └── PublCodeBlock.vue  개발 사용 예시 코드 블록
│   ├── router/
│   │   └── index.js           라우트 정의
│   ├── stores/
│   │   └── customer.js        고객 Pinia 스토어
│   ├── utils/
│   │   └── shareToken.js      공유 토큰 / URL 생성
│   ├── views/
│   │   ├── CustomerList.vue   고객 목록 (그룹 필터, 검색, 추가)
│   │   ├── CustomerDetail.vue 고객 상세 (조회 / 편집)
│   │   └── CustomerShare.vue  고객용 공유 페이지
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── db.json                    json-server 데이터
├── index.html
├── jsconfig.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js             개발 서버 5173, /api → 3001 프록시
```

## 화면 경로

| 경로 | 화면 | 파일 |
|------|------|------|
| `/` | 고객 목록 | `src/views/CustomerList.vue` |
| `/customers/:id` | 고객 상세 | `src/views/CustomerDetail.vue` |
| `/c/:token` | 공유 페이지 | `src/views/CustomerShare.vue` |
| `/publ` | 퍼블 페이지 목록 | `src/publ/PublHome.vue` |
| `/publ/components` | 컴포넌트 미리보기 | `src/publ/PublComponents.vue` |

## 실행

```bash
npm start
```

- 앱: http://localhost:5173
- API: http://localhost:3001/customers
