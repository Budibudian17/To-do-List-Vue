<template>
  <section class="max-w-3xl mx-auto">
    <div class="mb-4">
      <h2 class="text-2xl font-semibold">Weather</h2>
      <p class="text-gray-600 dark:text-gray-300">Lihat cuaca kota Anda.</p>
    </div>
    <WeatherWidget />
  </section>
</template>

<script setup lang="ts">
import WeatherWidget from '@/components/WeatherWidget.vue';
</script>
