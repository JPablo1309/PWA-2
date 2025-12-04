import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface Attempt {
    id?: number;
    date: Date;
    score: number;
    totalQuestions: number;
    details: { questionId: string; correct: boolean }[];
}

interface MathAppDB extends DBSchema {
    attempts: {
        key: number;
        value: Attempt;
        indexes: { 'by-date': Date };
    };
}

export class HistoryManager {
    private dbPromise: Promise<IDBPDatabase<MathAppDB>>;

    constructor() {
        this.dbPromise = openDB<MathAppDB>('math-pwa-db', 1, {
            upgrade(db) {
                const store = db.createObjectStore('attempts', { keyPath: 'id', autoIncrement: true });
                store.createIndex('by-date', 'date');
            },
        });
    }

    async saveAttempt(attempt: Omit<Attempt, 'id'>): Promise<number> {
        const db = await this.dbPromise;
        return db.add('attempts', attempt as Attempt);
    }

    async getRecentAttempts(limit: number = 5): Promise<Attempt[]> {
        const db = await this.dbPromise;
        const tx = db.transaction('attempts', 'readonly');
        const store = tx.objectStore('attempts');
        const all = await store.getAll();
        // Sort by date desc
        return all.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, limit);
    }

    async getAllAttempts(): Promise<Attempt[]> {
        const db = await this.dbPromise;
        return db.getAll('attempts');
    }
}
