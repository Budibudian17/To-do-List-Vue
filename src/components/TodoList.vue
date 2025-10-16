<template>
  <div class="space-y-4">
    <BaseCard>
      <form @submit.prevent="add" class="flex gap-2">
        <input v-model="newTitle" type="text" placeholder="Add a new task..." class="flex-1 rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 focus:ring-brand-purple focus:border-brand-purple" />
        <button type="submit" class="px-4 py-2 rounded-lg bg-brand-teal text-white hover:opacity-90">Add</button>
      </form>
    </BaseCard>

    <BaseCard>
      <div class="flex items-center justify-between mb-3">
        <div class="text-sm text-gray-600 dark:text-gray-300">Total: {{ total }} • Remaining: {{ remaining }}</div>
        <div class="flex gap-2">
          <button v-for="f in filters" :key="f.key" @click="setFilter(f.key)"
            class="px-3 py-1.5 rounded-lg text-sm"
            :class="filter === f.key ? 'bg-brand-purple text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200'">
            {{ f.label }}
          </button>
          <button @click="clearCompleted" class="px-3 py-1.5 rounded-lg text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">Clear Completed</button>
        </div>
      </div>

      <template v-if="tasks.length">
        <draggable
          v-if="filter === 'all'"
          v-model="dndList"
          item-key="id"
          handle=".grab"
          :animation="220"
          ghost-class="dnd-ghost"
          chosen-class="dnd-chosen"
          drag-class="dnd-drag"
          @start="onDragStart"
          @end="onReorder"
        >
          <template #item="{ element }">
            <li
              class="card-3d flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur"
              :style="cardStyle[element.id]"
              @mousemove="onMouseMove($event, element.id)"
              @mouseleave="onMouseLeave(element.id)"
            >
              <span class="grab cursor-grab select-none text-gray-400">≡</span>
              <input type="checkbox" :checked="element.completed" @change="toggle(element.id)" class="w-5 h-5 rounded" />
              <template v-if="editingId === element.id">
                <input v-model="editTitle" @keyup.enter="commitEdit(element.id)" @blur="commitEdit(element.id)" class="flex-1 rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 focus:ring-brand-purple focus:border-brand-purple" />
              </template>
              <template v-else>
                <span :class="element.completed ? 'line-through text-gray-400' : ''" class="flex-1">{{ element.title }}</span>
              </template>
              <div class="flex gap-2">
                <button v-if="editingId !== element.id" @click="startEdit(element)" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">Edit</button>
                <button v-else @click="cancelEdit" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">Cancel</button>
                <button @click="remove(element.id)" class="text-xs px-2 py-1 rounded bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300">Delete</button>
              </div>
            </li>
          </template>
        </draggable>

        <ul v-else class="space-y-2">
          <li v-for="task in tasks" :key="task.id" class="card-3d flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur"
              :style="cardStyle[task.id]"
              @mousemove="onMouseMove($event, task.id)"
              @mouseleave="onMouseLeave(task.id)">
            <input type="checkbox" :checked="task.completed" @change="toggle(task.id)" class="w-5 h-5 rounded" />
            <template v-if="editingId === task.id">
              <input v-model="editTitle" @keyup.enter="commitEdit(task.id)" @blur="commitEdit(task.id)" class="flex-1 rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 focus:ring-brand-purple focus:border-brand-purple" />
            </template>
            <template v-else>
              <span :class="task.completed ? 'line-through text-gray-400' : ''" class="flex-1">{{ task.title }}</span>
            </template>
            <div class="flex gap-2">
              <button v-if="editingId !== task.id" @click="startEdit(task)" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">Edit</button>
              <button v-else @click="cancelEdit" class="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">Cancel</button>
              <button @click="remove(task.id)" class="text-xs px-2 py-1 rounded bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300">Delete</button>
            </div>
          </li>
        </ul>
      </template>
      <template v-else>
        <div class="text-center py-10 text-gray-500">
          <div class="text-5xl mb-2">📝</div>
          <div class="font-medium">No tasks yet</div>
          <div class="text-sm">Add your first task to get started.</div>
        </div>
      </template>
    </BaseCard>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import BaseCard from './BaseCard.vue';
import draggable from 'vuedraggable';
import { useTodoStore, type TodoTask, type TodoFilter } from '@/stores/todoStore';

const store = useTodoStore();

const newTitle = ref<string>('');
const editingId = ref<string | null>(null);
const editTitle = ref<string>('');

const filters = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
] as { key: TodoFilter; label: string }[];

const filter = computed(() => store.filter);
const tasks = computed(() => store.filteredTasks);
const total = computed(() => store.total);
const remaining = computed(() => store.remaining);

// DnD state mirrors when filter is 'all'
const dndList = ref<TodoTask[]>([]);
watch(() => filter.value, (f) => {
  if (f === 'all') dndList.value = [...store.tasks];
});
watch(() => store.tasks, (list) => {
  if (filter.value === 'all') dndList.value = [...list];
}, { deep: true });

function onDragStart() { dragging.value = true; }
function onReorder() { dragging.value = false; store.reorderTasks(dndList.value); }

function add() {
  if (!newTitle.value.trim()) return;
  store.addTask(newTitle.value);
  newTitle.value = '';
}

function toggle(id: string) { store.toggleTask(id); }
function remove(id: string) { store.deleteTask(id); }
function setFilter(f: TodoFilter) { store.filterTasks(f); }
function clearCompleted() { store.clearCompleted(); }

function startEdit(task: TodoTask) {
  editingId.value = task.id;
  editTitle.value = task.title;
}
function cancelEdit() { editingId.value = null; }
function commitEdit(id: string) {
  if (editingId.value !== id) return;
  if (editTitle.value.trim()) store.updateTask(id, editTitle.value);
  editingId.value = null;
}

// 3D hover/drag effect
const dragging = ref<boolean>(false);
const cardStyle = ref<Record<string, string>>({});
function onMouseMove(e: MouseEvent, id: string) {
  if (dragging.value) return;
  const target = e.currentTarget as HTMLElement;
  const rect = target.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rx = ((y / rect.height) - 0.5) * -8; // tilt up/down
  const ry = ((x / rect.width) - 0.5) * 8;   // tilt left/right
  cardStyle.value[id] = `transform: perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(2px); box-shadow: 0 20px 35px -15px rgba(2,6,23,.25); transition: transform 40ms;`;
}
function onMouseLeave(id: string) {
  cardStyle.value[id] = 'transform: perspective(800px) rotateX(0) rotateY(0); transition: transform 180ms ease;';
}
</script>

<style scoped>
.dnd-ghost { opacity: .35; transform: scale(.98); }
.dnd-chosen { outline: 2px solid rgba(139,92,246,.5); }
.dnd-drag { cursor: grabbing !important; }
.card-3d { transition: transform 180ms ease, box-shadow 180ms ease; will-change: transform; }
</style>
