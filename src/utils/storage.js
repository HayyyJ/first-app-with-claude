export function loadFromStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : fallback
  } catch {
    return fallback
  }
}

export function saveToStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}
