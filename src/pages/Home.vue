<template>
  <main class="stage">
    <Button label="Create" @click="clicks++" />
    <p class="count">Clicks: {{ clicks }}</p>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Button from '../components/Button.vue'

const clicks = ref(0)
</script>

<style scoped>
.stage {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
  background-color: #f5f5f7;
}

.count {
  color: #555;
  font-size: 14px;
}
</style>
