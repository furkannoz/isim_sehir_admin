<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

type DashboardSummary = {
  total_users: number
  banned_users: number
  total_coin_balance: number
  total_games: number
  active_rooms: number
}

const loading = ref(true)
const errorMessage = ref('')
const summary = ref<DashboardSummary>({
  total_users: 0,
  banned_users: 0,
  total_coin_balance: 0,
  total_games: 0,
  active_rooms: 0
})

const metrics = computed(() => [
  { label: 'Toplam Kullanıcı', value: summary.value.total_users },
  { label: 'Banlı Kullanıcı', value: summary.value.banned_users },
  { label: 'Toplam Coin Bakiyesi', value: summary.value.total_coin_balance },
  { label: 'Toplam Oyun', value: summary.value.total_games },
  { label: 'Aktif Oda', value: summary.value.active_rooms }
])

onMounted(async () => {
  try {
    const response = await useApi<DashboardSummary>('/admin/dashboard')
    summary.value = response.data
  } catch (error: any) {
    errorMessage.value = error?.data?.message || 'Kontrol paneli yüklenemedi.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="form-stack">
    <div v-if="errorMessage" class="error-box">
      {{ errorMessage }}
    </div>

    <div v-if="loading" class="muted">
      Yükleniyor...
    </div>

    <section v-else class="dashboard-grid" aria-label="Kontrol paneli metrikleri">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card">
        <span class="metric-label">{{ metric.label }}</span>
        <strong class="metric-value">{{ metric.value }}</strong>
      </article>
    </section>
  </div>
</template>
