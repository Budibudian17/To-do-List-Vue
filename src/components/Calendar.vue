<template>
  <BaseCard padded>
    <div class="flex flex-col md:flex-row gap-6">
      <div class="flex-1">
        <div class="flex items-center justify-between mb-4">
          <button @click="prevMonth" class="px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-700">Prev</button>
          <div class="font-semibold">{{ monthLabel }}</div>
          <button @click="nextMonth" class="px-3 py-1.5 rounded bg-gray-100 dark:bg-gray-700">Next</button>
        </div>
        <div class="grid grid-cols-7 text-xs text-gray-500 mb-2">
          <div v-for="d in weekdays" :key="d" class="text-center">{{ d }}</div>
        </div>
        <div class="grid grid-cols-7 gap-2">
          <div v-for="cell in cells" :key="cell.key" @click="selectDate(cell.date)"
            class="rounded-lg p-2 border cursor-pointer transition-colors"
            :class="[
              cell.inMonth ? 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800' : 'border-transparent text-gray-400',
              isSameDate(cell.date, selectedDate) ? 'ring-2 ring-brand-purple' : ''
            ]">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm">{{ cell.date.getDate() }}</span>
              <span v-if="dayCount(cell.date)" class="text-[10px] px-1.5 py-0.5 rounded-full bg-brand-teal/10 text-brand-teal">{{ dayCount(cell.date) }}</span>
            </div>
            <div class="space-y-1 max-h-16 overflow-hidden">
              <div v-for="t in dayPreview(cell.date)" :key="t.id" class="truncate text-xs text-gray-600 dark:text-gray-300">• {{ t.title }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="w-full md:w-80">
        <div class="mb-3 font-semibold">{{ selectedLabel }}</div>
        <div v-if="selectedTasks.length" class="space-y-2">
          <div v-for="t in selectedTasks" :key="t.id" class="p-2 rounded border border-gray-200 dark:border-gray-700">
            <div class="text-sm" :class="t.completed ? 'line-through text-gray-400' : ''">{{ t.title }}</div>
            <div class="text-[10px] text-gray-500">{{ new Date(t.createdAt).toLocaleTimeString() }}</div>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500">No tasks this day.</div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import BaseCard from './BaseCard.vue';
import { useTodoStore, type TodoTask } from '@/stores/todoStore';

const store = useTodoStore();

const viewDate = ref<Date>(new Date());
const selectedDate = ref<Date>(new Date());

const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const monthLabel = computed(() => viewDate.value.toLocaleDateString(undefined, { year: 'numeric', month: 'long' }));
const selectedLabel = computed(() => selectedDate.value.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));

function startOfMonth(d: Date): Date { return new Date(d.getFullYear(), d.getMonth(), 1); }
function endOfMonth(d: Date): Date { return new Date(d.getFullYear(), d.getMonth() + 1, 0); }
function toKey(d: Date): string { return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }
function isSameDate(a: Date, b: Date): boolean { return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }

const cells = computed(() => {
  const start = startOfMonth(viewDate.value);
  const end = endOfMonth(viewDate.value);
  const startDay = start.getDay();
  const totalDays = end.getDate();

  const days: { key: string; date: Date; inMonth: boolean }[] = [];
  // leading
  for (let i = 0; i < startDay; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() - (startDay - i));
    days.push({ key: toKey(d) + '-lead', date: d, inMonth: false });
  }
  // month days
  for (let i = 1; i <= totalDays; i++) {
    const d = new Date(viewDate.value.getFullYear(), viewDate.value.getMonth(), i);
    days.push({ key: toKey(d), date: d, inMonth: true });
  }
  // trailing to fill 6 rows
  while (days.length % 7 !== 0) {
    const last = days[days.length - 1].date;
    const d = new Date(last);
    d.setDate(d.getDate() + 1);
    days.push({ key: toKey(d) + '-trail', date: d, inMonth: false });
  }
  return days;
});

function prevMonth() { const d = new Date(viewDate.value); d.setMonth(d.getMonth() - 1); viewDate.value = d; }
function nextMonth() { const d = new Date(viewDate.value); d.setMonth(d.getMonth() + 1); viewDate.value = d; }
function selectDate(d: Date) { selectedDate.value = new Date(d); if (d.getMonth() !== viewDate.value.getMonth()) viewDate.value = new Date(d); }

function sameDay(ts: number, d: Date): boolean {
  const x = new Date(ts);
  return x.getFullYear()===d.getFullYear() && x.getMonth()===d.getMonth() && x.getDate()===d.getDate();
}

function dayPreview(d: Date): TodoTask[] { return store.tasks.filter(t => sameDay(t.createdAt, d)).slice(0, 2); }
function dayCount(d: Date): number { return store.tasks.filter(t => sameDay(t.createdAt, d)).length; }
const selectedTasks = computed(() => store.tasks.filter(t => sameDay(t.createdAt, selectedDate.value)));
</script>
