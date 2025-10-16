<template>
  <BaseCard>
    <div class="space-y-4">
      <form @submit.prevent="searchByCity" class="flex gap-2">
        <input v-model="city" type="text" placeholder="Cari kota..." class="flex-1 rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 focus:ring-brand-purple focus:border-brand-purple" />
        <button type="submit" class="px-4 py-2 rounded-lg bg-brand-purple text-white hover:opacity-90">Cari</button>
        <button type="button" @click="detectLocation" class="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">Deteksi lokasi</button>
      </form>

      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="col-span-1 md:col-span-2 h-28 rounded-lg bg-gray-100 dark:bg-gray-700 animate-pulse" />
        <div class="h-28 rounded-lg bg-gray-100 dark:bg-gray-700 animate-pulse" />
      </div>

      <div v-else-if="weather" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="col-span-1 md:col-span-2 p-4 rounded-lg bg-gradient-to-br from-brand-teal/10 to-brand-purple/10 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700">
          <div class="text-lg font-semibold mb-1">{{ weather.name }}</div>
          <div class="text-4xl font-bold">{{ Math.round(weather.main.temp) }}°C</div>
          <div class="text-sm text-gray-600 dark:text-gray-300">Terasa seperti {{ Math.round(weather.main.feels_like) }}°C</div>
        </div>
        <div class="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 flex items-center gap-4">
          <img v-if="iconUrl" :src="iconUrl" alt="icon" class="w-16 h-16" />
          <div>
            <div class="font-medium">{{ weather.weather[0].main }}</div>
            <div class="text-sm text-gray-600 dark:text-gray-300">{{ weather.weather[0].description }}</div>
          </div>
        </div>
      </div>

      <p v-else class="text-sm text-gray-500">Masukkan kota atau gunakan lokasi.</p>

      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import axios from 'axios';
import BaseCard from './BaseCard.vue';

interface WeatherResponse {
  name: string;
  weather: { main: string; description: string; icon: string }[];
  main: { temp: number; feels_like: number };
}

const city = ref<string>('');
const weather = ref<WeatherResponse | null>(null);
const loading = ref<boolean>(false);
const error = ref<string>('');

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string | undefined;

const iconUrl = computed(() => {
  const icon = weather.value?.weather?.[0]?.icon;
  return icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : '';
});

async function fetchWeatherByQuery(params: Record<string, string | number>) {
  if (!API_KEY) {
    error.value = 'API key OpenWeather belum dikonfigurasi';
    return;
  }
  loading.value = true;
  error.value = '';
  try {
    const { data } = await axios.get<WeatherResponse>('https://api.openweathermap.org/data/2.5/weather', {
      params: { units: 'metric', appid: API_KEY, ...params }
    });
    weather.value = data;
  } catch (e) {
    error.value = 'Gagal mengambil data cuaca';
    weather.value = null;
  } finally {
    loading.value = false;
  }
}

function searchByCity() {
  if (!city.value.trim()) return;
  fetchWeatherByQuery({ q: city.value.trim() });
}

function detectLocation() {
  if (!navigator.geolocation) {
    error.value = 'Geolocation tidak didukung';
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      fetchWeatherByQuery({ lat: latitude, lon: longitude });
    },
    () => { error.value = 'Tidak dapat mendeteksi lokasi'; }
  );
}
</script>
