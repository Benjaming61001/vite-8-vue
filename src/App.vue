<template>
  <main class="container">
    <component :is="layout" />
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { useRoute } from 'vue-router'

import Custom from './layouts/Custom.vue'
import Default from './layouts/Default.vue'

const route = useRoute()

const layout = computed((): Component => {
  switch (route.meta.layout) {
    case 'Custom':
      return Custom
    default:
      return Default
  }
})
</script>

<style scoped></style>
