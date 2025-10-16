import { defineStore } from 'pinia';

interface UserState {
	username: string | null;
}

const STORAGE_KEY = 'vpd_username_v1';

function loadUsername(): string | null {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
}

function saveUsername(name: string | null): void {
	try {
		if (name) localStorage.setItem(STORAGE_KEY, name);
		else localStorage.removeItem(STORAGE_KEY);
	} catch {
		// ignore
	}
}

export const useUserStore = defineStore('user', {
	state: (): UserState => ({ username: loadUsername() }),
	actions: {
		setUsername(name: string) {
			this.username = name.trim() || null;
			saveUsername(this.username);
		},
		clearUser() {
			this.username = null;
			saveUsername(null);
		}
	}
});
