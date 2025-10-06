<template>
  <button 
    @click="$emit('click')"
    class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
  >
    <span class="text-xl">+</span>
    Добавить учетную запись
  </button>
</template>

<script setup lang="ts">
defineEmits(['click'])
</script>
