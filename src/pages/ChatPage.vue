<template>
  <section class="max-w-4xl mx-auto">
    <div class="mb-4">
      <h2 class="text-2xl font-semibold">Realtime Chat</h2>
      <p class="text-gray-600 dark:text-gray-300">Bergabung ke ruang chat umum.</p>
    </div>
    <ChatRoom />
  </section>
</template>

<script setup lang="ts">
import ChatRoom from '@/components/ChatRoom.vue';
</script>
