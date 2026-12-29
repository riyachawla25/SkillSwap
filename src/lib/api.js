function readAuth() {
  for (const storage of [sessionStorage, localStorage]) {
    try {
      const value = storage.getItem('skillswapAuth')
      if (value) return JSON.parse(value)
    } catch {
      storage.removeItem('skillswapAuth')
    }
  }
  return null
}

function saveAuth(auth, remember = false) {
  clearAuth()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem('skillswapAuth', JSON.stringify(auth))
}

function clearAuth() {
  localStorage.removeItem('skillswapAuth')
  sessionStorage.removeItem('skillswapAuth')
}

async function api(path, options = {}) {
  const auth = readAuth()
  const response = await fetch(path, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(auth?.token ? { Authorization: `Bearer ${auth.token}` } : {}),
      ...options.headers
    }
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Request failed. Please try again.')
  return data
}

export { api, clearAuth, readAuth, saveAuth }
