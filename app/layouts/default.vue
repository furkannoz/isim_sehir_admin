<script setup lang="ts">
import { Coins, LayoutDashboard, LogOut, ScrollText, Settings, Shield, Users } from '@lucide/vue'

const auth = useAuthStore()
const route = useRoute()

const navItems = [
  { label: 'Kontrol Paneli', to: '/', icon: LayoutDashboard },
  { label: 'Kullanıcılar', to: '/users', icon: Users },
  { label: 'Arayüz Ayarları', to: '/ui-config', icon: Settings },
  { label: 'Coin Yönetimi', to: '/coins', icon: Coins },
  { label: 'İşlem Kayıtları', to: '/audit-logs', icon: ScrollText }
]

const title = computed(() => {
  const current = navItems.find((item) => item.to === route.path)
  return current?.label || 'Kontrol Paneli'
})

onMounted(() => {
  auth.init()
})

const logout = async () => {
  await auth.logout()
  await navigateTo('/login')
}
</script>

<template>
  <div class="admin-shell">
    <aside class="sidebar">
      <div class="sidebar-header">
        <span class="brand-mark" aria-hidden="true">
          <Shield :size="21" />
        </span>
        <span class="sidebar-title">İsim Şehir Yönetim</span>
      </div>

      <nav class="nav-list" aria-label="Yönetim paneli menüsü">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: route.path === item.to }"
        >
          <component :is="item.icon" :size="18" />
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <div class="sidebar-footer">
        <button class="logout-button icon-button" type="button" @click="logout">
          <LogOut :size="18" />
          <span>Çıkış Yap</span>
        </button>
      </div>
    </aside>

    <div class="main-area">
      <header class="topbar">
        <h1>{{ title }}</h1>
        <span class="user-chip">{{ auth.user?.username || 'Yönetici' }}</span>
      </header>

      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>
