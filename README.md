# Vue Productivity Dashboard

Vue 3 + TypeScript + Pinia + TailwindCSS + Axios + Firebase Realtime Database. Dashboard modern dengan tiga fitur utama: Todo List, Weather, dan Realtime Chat.

## Fitur
- Todo List: CRUD, filter All/Active/Completed, persist localStorage
- Weather: Cari kota, ikon cuaca, geolocation, loading spinner
- Realtime Chat: Firebase Realtime Database, auto-scroll, username dari Pinia
- UI: Sidebar navigasi, Navbar dengan jam real-time, dark mode toggle

## Teknologi
- Vue 3 (Composition API, TypeScript)
- Vite
- Pinia
- Vue Router
- TailwindCSS
- Axios
- Firebase Realtime Database (SDK modular)

## Menjalankan secara lokal
```bash
# install deps
pnpm i # atau: npm i / yarn

# jalankan dev server
pnpm dev # atau: npm run dev / yarn dev
```

## Konfigurasi Environment
Buat file `.env` di root:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_DATABASE_URL=...
VITE_FIREBASE_PROJECT_ID=...
VITE_OPENWEATHER_API_KEY=...
```

## Struktur Proyek
```
src/
  assets/tailwind.css
  App.vue
  main.ts
  router/index.ts
  components/
    Sidebar.vue
    Navbar.vue
    TodoList.vue
    WeatherWidget.vue
    ChatRoom.vue
  pages/
    TodoPage.vue
    WeatherPage.vue
    ChatPage.vue
  stores/
    todoStore.ts
    userStore.ts
  firebase.ts
```

## Deploy ke Vercel
1. Push repo ke GitHub
2. Di Vercel, import project dari repo tersebut
3. Set Environment Variables (lihat bagian .env)
4. Build command: `vite build` (otomatis), Output dir: `dist`
5. Deploy

## Catatan
- Pastikan API key OpenWeather di `VITE_OPENWEATHER_API_KEY`
- Firebase menggunakan Realtime Database. Buat database di mode test/dev dan ambil `databaseURL`.
