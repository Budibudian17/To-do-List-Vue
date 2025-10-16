import { defineStore } from 'pinia';

export type TodoFilter = 'all' | 'active' | 'completed';

export interface TodoTask {
	id: string;
	title: string;
	completed: boolean;
	createdAt: number;
}

interface TodoState {
	tasks: TodoTask[];
	filter: TodoFilter;
}

const STORAGE_KEY = 'vpd_todos_v1';

function loadFromStorage(): TodoTask[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? (JSON.parse(raw) as TodoTask[]) : [];
	} catch {
		return [];
	}
}

function saveToStorage(tasks: TodoTask[]): void {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
	} catch {
		// ignore
	}
}

export const useTodoStore = defineStore('todo', {
	state: (): TodoState => ({
		tasks: loadFromStorage(),
		filter: 'all'
	}),
	getters: {
		filteredTasks(state): TodoTask[] {
			if (state.filter === 'active') return state.tasks.filter(t => !t.completed);
			if (state.filter === 'completed') return state.tasks.filter(t => t.completed);
			return state.tasks;
		},
		total(state): number { return state.tasks.length; },
		remaining(state): number { return state.tasks.filter(t => !t.completed).length; }
	},
	actions: {
		addTask(title: string) {
			const task: TodoTask = {
				id: crypto.randomUUID(),
				title: title.trim(),
				completed: false,
				createdAt: Date.now()
			};
			if (!task.title) return;
			this.tasks.unshift(task);
			saveToStorage(this.tasks);
		},
		toggleTask(id: string) {
			this.tasks = this.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
			saveToStorage(this.tasks);
		},
		updateTask(id: string, title: string) {
			const newTitle = title.trim();
			if (!newTitle) return;
			this.tasks = this.tasks.map(t => t.id === id ? { ...t, title: newTitle } : t);
			saveToStorage(this.tasks);
		},
		deleteTask(id: string) {
			this.tasks = this.tasks.filter(t => t.id !== id);
			saveToStorage(this.tasks);
		},
		clearCompleted() {
			this.tasks = this.tasks.filter(t => !t.completed);
			saveToStorage(this.tasks);
		},
		reorderTasks(newOrder: TodoTask[]) {
			// Only accept reorder when all tasks are present
			if (newOrder.length !== this.tasks.length) return;
			this.tasks = [...newOrder];
			saveToStorage(this.tasks);
		},
		filterTasks(filter: TodoFilter) {
			this.filter = filter;
		}
	}
});
