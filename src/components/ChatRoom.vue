<template>
  <BaseCard padded>
    <div class="h-[70vh] flex flex-col">
      <div class="flex items-center gap-2 mb-3">
        <input v-model="nameInput" placeholder="Nama anda" class="rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 focus:ring-brand-purple focus:border-brand-purple" />
        <button @click="saveName" class="px-3 py-1.5 rounded bg-brand-teal text-white">Simpan</button>
      </div>

      <div v-if="!configured" class="flex-1 flex items-center justify-center text-center text-sm text-amber-600 dark:text-amber-400">
        Set Firebase env vars (.env) untuk mengaktifkan chat realtime.
      </div>

      <div v-else ref="scrollArea" class="flex-1 overflow-y-auto space-y-2 p-2 rounded border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <div v-for="m in messages" :key="m.id" class="max-w-[80%] p-2 rounded-2xl border border-gray-200 dark:border-gray-700" :class="m.username === (userStore.username || 'Guest') ? 'ml-auto bg-brand-purple/10 dark:bg-brand-purple/20' : 'mr-auto bg-white dark:bg-gray-800'">
          <div class="text-xs text-gray-500 mb-1">{{ new Date(m.timestamp).toLocaleTimeString() }} • <strong>{{ m.username }}</strong></div>
          <div class="whitespace-pre-wrap">{{ m.message }}</div>
        </div>
      </div>

      <form v-if="configured" @submit.prevent="send" class="mt-3 flex gap-2">
        <input v-model="text" placeholder="Ketik pesan..." class="flex-1 rounded border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 focus:ring-brand-purple focus:border-brand-purple" />
        <button type="submit" class="px-4 py-2 rounded-lg bg-brand-purple text-white">Kirim</button>
      </form>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { useUserStore } from '@/stores/userStore';
import { getRealtimeDb, isFirebaseConfigured } from '@/firebase';
import { ref as dbRef, onChildAdded, push, set, off, Database } from 'firebase/database';
import BaseCard from './BaseCard.vue';

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: number;
}

const configured = isFirebaseConfigured();

const userStore = useUserStore();
const nameInput = ref<string>(userStore.username || '');
const text = ref<string>('');
const messages = ref<ChatMessage[]>([]);
const scrollArea = ref<HTMLDivElement | null>(null);

function saveName() { userStore.setUsername(nameInput.value); }

function scrollToBottom() {
  nextTick(() => {
    const el = scrollArea.value;
    if (el) el.scrollTop = el.scrollHeight;
  });
}

let unsubscribe: (() => void) | null = null;

onMounted(() => {
  if (!configured) return;
  const db = getRealtimeDb() as Database | null;
  if (!db) return;
  const roomRef = dbRef(db, 'rooms/global');

  const handler = onChildAdded(roomRef, (snapshot) => {
    const val = snapshot.val() as Omit<ChatMessage, 'id'>;
    messages.value.push({ id: snapshot.key || crypto.randomUUID(), ...val });
    scrollToBottom();
  });
  unsubscribe = () => off(roomRef, 'child_added', handler as any);
});

onUnmounted(() => { if (unsubscribe) unsubscribe(); });

async function send() {
  if (!configured) return;
  const db = getRealtimeDb() as Database | null;
  if (!db) return;
  const username = userStore.username || 'Guest';
  const message = text.value.trim();
  if (!message) return;
  const roomRef = dbRef(db, 'rooms/global');
  const msgRef = push(roomRef);
  await set(msgRef, { username, message, timestamp: Date.now() });
  text.value = '';
  scrollToBottom();
}
</script>
