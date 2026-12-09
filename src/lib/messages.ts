import dbConnect from '@/lib/db';

export interface MessageInput {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}

export interface MessageRecord extends MessageInput {
    id: number;
    createdAt: string;
    read: boolean;
}

export function createMessage(message: MessageInput) {
    return dbConnect()
        .prepare(`
            INSERT INTO messages (firstName, lastName, email, subject, message, createdAt)
            VALUES (@firstName, @lastName, @email, @subject, @message, @createdAt)
        `)
        .run({ ...message, createdAt: new Date().toISOString() });
}

export function getMessages(): MessageRecord[] {
    const rows = dbConnect()
        .prepare('SELECT id, firstName, lastName, email, subject, message, createdAt, read FROM messages ORDER BY createdAt DESC, id DESC')
        .all() as (Omit<MessageRecord, 'read'> & { read: number })[];

    return rows.map((row) => ({ ...row, read: row.read === 1 }));
}

export function setMessageRead(id: string, read: boolean) {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1) return false;

    return dbConnect()
        .prepare('UPDATE messages SET read = ? WHERE id = ?')
        .run(read ? 1 : 0, numericId)
        .changes > 0;
}

export function deleteMessage(id: string) {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1) return false;

    return dbConnect()
        .prepare('DELETE FROM messages WHERE id = ?')
        .run(numericId)
        .changes > 0;
}
