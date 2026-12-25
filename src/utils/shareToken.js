export function createShareToken() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
}

export function shareUrl(token) {
  return `${window.location.origin}/c/${token}`
}
