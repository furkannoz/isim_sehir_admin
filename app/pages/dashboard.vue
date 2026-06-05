<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

await navigateTo('/')
</script>

<template>
  <div />
</template>
