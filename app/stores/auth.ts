import { defineStore } from 'pinia'

type AdminUser = {
  id: number
  name: string
  username: string
  email?: string | null
  role?: string
  is_admin?: boolean
}

type LoginPayload = {
  access_token: string
  token_type: string
  expires_in: number
  user: AdminUser
}

const TOKEN_KEY = 'isim_sehir_admin_token'

const isAdminUser = (user: AdminUser | null) => {
  return user?.role === 'admin' || user?.is_admin === true
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as AdminUser | null,
    initialized: false,
    loading: false
  }),

  actions: {
    init() {
      if (!import.meta.client || this.initialized) {
        return
      }

      this.token = localStorage.getItem(TOKEN_KEY)
      this.initialized = true
    },

    async login(username: string, password: string) {
      this.loading = true

      try {
        const response = await useApi<LoginPayload>('/auth/login', {
          method: 'POST',
          body: { username, password }
        })

        if (!isAdminUser(response.data.user)) {
          throw new Error('Bu hesabın yönetim paneline erişim yetkisi yok.')
        }

        this.token = response.data.access_token
        this.user = response.data.user

        if (import.meta.client) {
          localStorage.setItem(TOKEN_KEY, this.token)
        }

        return response.data
      } finally {
        this.loading = false
      }
    },

    async me() {
      if (!this.token) {
        return null
      }

      const response = await useApi<AdminUser>('/auth/me')

      if (!isAdminUser(response.data)) {
        await this.logout()
        throw new Error('Bu hesabın yönetim paneline erişim yetkisi yok.')
      }

      this.user = response.data

      return response.data
    },

    async logout() {
      try {
        if (this.token) {
          await useApi<null>('/auth/logout', { method: 'POST' })
        }
      } finally {
        this.token = null
        this.user = null

        if (import.meta.client) {
          localStorage.removeItem(TOKEN_KEY)
        }
      }
    }
  }
})
