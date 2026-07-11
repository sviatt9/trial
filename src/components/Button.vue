<template>
  <button class="btn" :disabled="disabled" @click="emit('click', $event)">
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: 'Create',
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<style scoped>
.btn {
  position: relative;
  height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: 12px;
  overflow: hidden;
  background-color: #2563eb;
  color: #ffffff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
}

/* Overlay layer sits on top of the blue fill; only its opacity animates */
.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background-color: #ffffff;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
}

/* Slight white overlay on hover */
.btn:hover:not(:disabled)::after {
  opacity: 0.12;
}

/* Darker overlay while pressed */
.btn:active:not(:disabled)::after {
  background-color: #000000;
  opacity: 0.16;
}

.btn:focus-visible {
  outline: 2px solid #93c5fd;
  outline-offset: 2px;
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
