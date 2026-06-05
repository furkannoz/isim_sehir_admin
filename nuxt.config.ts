// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: {
        lang: 'tr'
      },
      title: 'İsim Şehir Yönetim Paneli'
    }
  },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/admin.css'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://isimsehir-app.malzemebilgisi.com/api/v1'
    }
  }
})
