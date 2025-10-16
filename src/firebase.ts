import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined;
const databaseURL = import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined;
const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;

const hasConfig = Boolean(apiKey && authDomain && databaseURL && projectId);

let app: FirebaseApp | null = null;

export function getFirebaseApp(): FirebaseApp | null {
	if (!hasConfig) return null;
	if (!app) {
		app = initializeApp({ apiKey, authDomain, databaseURL, projectId });
	}
	return app;
}

export function getRealtimeDb() {
	const a = getFirebaseApp();
	if (!a) return null;
	return getDatabase(a);
}

export function isFirebaseConfigured(): boolean { return hasConfig; }
