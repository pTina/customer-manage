export const CUSTOMER_GROUPS = ['그룹 A', '그룹 B', '그룹 C']

export function pickRandomGroup() {
  return CUSTOMER_GROUPS[Math.floor(Math.random() * CUSTOMER_GROUPS.length)]
}
