<template>
  <section class="bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-100 dark:border-gray-700" :class="padding">
    <slot />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{ padded?: boolean }>(), { padded: true });
const padding = computed(() => (props.padded ? 'p-4 md:p-6' : ''));
</script>
