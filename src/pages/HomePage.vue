<template>
  <div
    class="*:bg-background bg-nickel *:border-nickel text-white *:rounded-lg *:border *:px-6 *:py-4 *:first:rounded-t-none *:last:rounded-b-none">
    <ComponentA />
    <ComponentB />
    <ComponentC />
    <code class="flex flex-col">
      {{ arr }}
    </code>
    <code class="block">
      {{ obj }}
    </code>
  </div>
</template>

<script setup lang="ts">
import ComponentA from '@/components/ComponentA.vue'
import ComponentB from '@/components/ComponentB.vue'
import ComponentC from '@/components/ComponentC.vue'

const arr = [{ name: '' }, { name: '' }, { name: '' }, { name: '' }, { name: '' }]
const obj = { name: '' }
</script>

<style scoped></style>
