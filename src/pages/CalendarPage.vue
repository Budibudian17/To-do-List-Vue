<template>
  <section class="max-w-6xl mx-auto">
    <div class="mb-4">
      <h2 class="text-2xl font-semibold">Calendar</h2>
      <p class="text-gray-600 dark:text-gray-300">Lihat tugas per hari.</p>
    </div>
    <Calendar />
  </section>
</template>

<script setup lang="ts">
import Calendar from '@/components/Calendar.vue';
</script>
