<template>
  <section class="max-w-3xl mx-auto">
    <div class="mb-4">
      <h2 class="text-2xl font-semibold">Todo List</h2>
      <p class="text-gray-600 dark:text-gray-300">Kelola tugas harian Anda.</p>
    </div>
    <TodoList />
  </section>
</template>

<script setup lang="ts">
import TodoList from '@/components/TodoList.vue';
</script>
