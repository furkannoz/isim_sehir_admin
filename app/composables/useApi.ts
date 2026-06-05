type ApiEnvelope<T> = {
  success: boolean
  message: string
  data: T
}

export async function useApi<T>(path: string, options: Record<string, unknown> = {}) {
  const config = useRuntimeConfig()
  const auth = useAuthStore()
  const headers = {
    Accept: 'application/json',
    ...((options.headers as Record<string, string> | undefined) || {})
  }

  if (auth.token) {
    headers.Authorization = `Bearer ${auth.token}`
  }

  return await $fetch<ApiEnvelope<T>>(path, {
    baseURL: config.public.apiBase,
    ...options,
    headers
  })
}
