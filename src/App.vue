<template>
  <div :class="[{ dark: isDark }]" class="h-full">
    <div class="min-h-full flex bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Sidebar class="hidden md:block" />
      <div class="flex-1 flex flex-col">
        <Navbar @toggle-dark="toggleDark" />
        <main class="p-4 md:p-6">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Sidebar from './components/Sidebar.vue';
import Navbar from './components/Navbar.vue';

const isDark = ref<boolean>(false);

onMounted(() => {
	const saved = localStorage.getItem('vpd_dark');
	isDark.value = saved === '1';
	applyDark();
});

function applyDark() {
	const root = document.documentElement;
	if (isDark.value) root.classList.add('dark');
	else root.classList.remove('dark');
}

function toggleDark() {
	isDark.value = !isDark.value;
	localStorage.setItem('vpd_dark', isDark.value ? '1' : '0');
	applyDark();
}
</script>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity .15s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
