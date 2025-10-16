import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const TodoPage = () => import('@/pages/TodoPage.vue');
const WeatherPage = () => import('@/pages/WeatherPage.vue');
const ChatPage = () => import('@/pages/ChatPage.vue');
const CalendarPage = () => import('@/pages/CalendarPage.vue');

const routes: RouteRecordRaw[] = [
	{ path: '/', redirect: '/todo' },
	{ path: '/todo', name: 'todo', component: TodoPage },
	{ path: '/weather', name: 'weather', component: WeatherPage },
	{ path: '/chat', name: 'chat', component: ChatPage },
	{ path: '/calendar', name: 'calendar', component: CalendarPage }
];

const router = createRouter({
	history: createWebHistory(),
	routes
});

export default router;
