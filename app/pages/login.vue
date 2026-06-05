<script setup lang="ts">
import { LoaderCircle, Shield } from '@lucide/vue'

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

const auth = useAuthStore()
const username = ref('poyrazr438')
const password = ref('')
const errorMessage = ref('')

const submit = async () => {
  errorMessage.value = ''

  try {
    await auth.login(username.value, password.value)
    await navigateTo('/')
  } catch (error: any) {
    errorMessage.value = error?.data?.message || error?.message || 'Giriş yapılamadı.'
  }
}
</script>

<template>
  <section class="login-panel">
    <div class="login-brand">
      <span class="brand-mark" aria-hidden="true">
        <Shield :size="21" />
      </span>
      <h1 class="login-title">İsim Şehir Yönetim</h1>
    </div>

    <form class="form-stack" @submit.prevent="submit">
      <div v-if="errorMessage" class="error-box">
        {{ errorMessage }}
      </div>

      <div class="field">
        <label for="username">Kullanıcı Adı</label>
        <input id="username" v-model="username" name="username" autocomplete="username" required>
      </div>

      <div class="field">
        <label for="password">Şifre</label>
        <input id="password" v-model="password" name="password" type="password" autocomplete="current-password" required>
      </div>

      <button class="primary-button" type="submit" :disabled="auth.loading">
        <LoaderCircle v-if="auth.loading" :size="18" />
        <span>Giriş Yap</span>
      </button>
    </form>
  </section>
</template>
