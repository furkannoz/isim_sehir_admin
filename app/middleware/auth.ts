export default defineNuxtRouteMiddleware(async () => {
  if (!import.meta.client) {
    return
  }

  const auth = useAuthStore()
  auth.init()

  if (!auth.token) {
    return navigateTo('/login')
  }

  if (!auth.user) {
    try {
      await auth.me()
    } catch {
      await auth.logout()
      return navigateTo('/login')
    }
  }
})
