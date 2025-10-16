<template>
  <header class="sticky top-0 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
    <div class="h-0.5 bg-gradient-to-r from-brand-teal via-brand-purple to-brand-teal opacity-70"></div>
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <span class="w-2.5 h-2.5 rounded-full bg-brand-teal" />
        <h1 class="font-semibold text-gray-900 dark:text-gray-100">Vue Productivity Dashboard</h1>
      </div>
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-600 dark:text-gray-300">{{ timeString }}</span>
        <button @click="$emit('toggle-dark')" class="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600">Theme</button>
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-700 dark:text-gray-200">{{ username || 'Guest' }}</span>
          <button v-if="username" @click="logout" class="text-xs px-2 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-300">Logout</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue';
import { useUserStore } from '@/stores/userStore';

const userStore = useUserStore();
const username = computed(() => userStore.username);

const timeString = ref<string>('');
let timer: number | undefined;
const updateTime = () => { timeString.value = new Date().toLocaleString(); };

onMounted(() => {
  updateTime();
  timer = window.setInterval(updateTime, 1000);
});

onUnmounted(() => { if (timer) window.clearInterval(timer); });

function logout() { userStore.clearUser(); }
</script>
