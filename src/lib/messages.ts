import dbConnect from '@/lib/db';

export interface MessageInput {
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
}

export function createMessage(message: MessageInput) {
    return dbConnect()
        .prepare(`
            INSERT INTO messages (firstName, lastName, email, subject, message, createdAt)
            VALUES (@firstName, @lastName, @email, @subject, @message, @createdAt)
        `)
        .run({ ...message, createdAt: new Date().toISOString() });
}
