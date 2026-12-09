import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

declare global {
    var sqliteDb: Database.Database | undefined;
}

function createDatabase() {
    const databasePath = resolve(
        process.cwd(),
        process.env.SQLITE_DB_PATH || 'data/portfolio.sqlite'
    );
    mkdirSync(dirname(databasePath), { recursive: true });

    const db = new Database(databasePath);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    db.exec(`
        CREATE TABLE IF NOT EXISTS posts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL CHECK (length(title) <= 60),
            slug TEXT NOT NULL UNIQUE,
            excerpt TEXT NOT NULL CHECK (length(excerpt) <= 200),
            content TEXT NOT NULL,
            coverImage TEXT NOT NULL,
            date TEXT NOT NULL,
            author TEXT NOT NULL,
            seoTitle TEXT CHECK (seoTitle IS NULL OR length(seoTitle) <= 60),
            seoDescription TEXT CHECK (seoDescription IS NULL OR length(seoDescription) <= 160)
        );

        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            firstName TEXT NOT NULL,
            lastName TEXT,
            email TEXT NOT NULL,
            subject TEXT,
            message TEXT NOT NULL,
            createdAt TEXT NOT NULL,
            read INTEGER NOT NULL DEFAULT 0 CHECK (read IN (0, 1))
        );

    `);

    return db;
}

function ensureBusinessTables(db: Database.Database) {
    db.exec(`
        CREATE TABLE IF NOT EXISTS businesses (
            slug TEXT PRIMARY KEY,
            data TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS app_state (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS managed_content (
            kind TEXT NOT NULL CHECK (kind IN ('products', 'services', 'testimonials')),
            id TEXT NOT NULL,
            slug TEXT NOT NULL,
            data TEXT NOT NULL,
            PRIMARY KEY (kind, id),
            UNIQUE (kind, slug)
        );
    `);
}

export default function dbConnect() {
    if (!global.sqliteDb) {
        global.sqliteDb = createDatabase();
    }

    ensureBusinessTables(global.sqliteDb);
    return global.sqliteDb;
}
