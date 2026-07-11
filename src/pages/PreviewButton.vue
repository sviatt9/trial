<template>
  <main class="stage">
    <Button />
  </main>
</template>

<script setup lang="ts">
import Button from '../components/Button.vue'
</script>

<style scoped>
.stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f7;
}
</style>
