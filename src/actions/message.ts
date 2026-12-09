'use server';

import { deleteMessage, setMessageRead } from '@/lib/messages';
import { revalidatePath } from 'next/cache';

export async function setMessageReadAction(id: string, read: boolean) {
    if (!setMessageRead(id, read)) throw new Error('The message could not be updated because it no longer exists.');
    revalidatePath('/admin/messages');
    revalidatePath('/admin');
}

export async function deleteMessageAction(id: string) {
    if (!deleteMessage(id)) throw new Error('The message could not be deleted because it no longer exists.');
    revalidatePath('/admin/messages');
    revalidatePath('/admin');
}
