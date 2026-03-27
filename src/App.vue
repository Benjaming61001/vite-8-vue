<template>
  <main class="container">
    <h1>You did it!</h1>
    <Default>
      <router-view />
    </Default>
  </main>
</template>

<script setup lang="ts">
import Default from './layouts/Default.vue'
</script>

<style scoped></style>
