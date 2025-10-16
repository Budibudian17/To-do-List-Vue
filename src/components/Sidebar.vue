<template>
  <aside class="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 min-h-screen p-4">
    <div class="flex items-center gap-2 mb-6">
      <span class="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-brand-teal to-brand-purple" />
      <div class="text-xl font-semibold text-gray-900 dark:text-gray-100">Dashboard</div>
    </div>
    <nav class="space-y-1">
      <RouterLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
        :class="route.path.startsWith(item.to)
          ? 'bg-teal-50 text-teal-700 dark:bg-gray-700 dark:text-teal-300'
          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700'"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { useRoute, RouterLink } from 'vue-router';
import { ClipboardDocumentListIcon, CloudIcon, ChatBubbleLeftRightIcon, CalendarDaysIcon } from '@heroicons/vue/24/outline';

interface NavItem { to: string; label: string; icon: any }
const items: NavItem[] = [
  { to: '/todo', label: 'Todo', icon: ClipboardDocumentListIcon },
  { to: '/weather', label: 'Weather', icon: CloudIcon },
  { to: '/chat', label: 'Chat', icon: ChatBubbleLeftRightIcon },
  { to: '/calendar', label: 'Calendar', icon: CalendarDaysIcon },
];

const route = useRoute();
</script>
