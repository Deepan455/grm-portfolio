'use server';

import { createMessage } from '@/lib/messages';
import { sendEmail } from '@/lib/email';

export async function submitContactForm(prevState: { error?: string; success?: string } | undefined, formData: FormData) {
    const firstName = formData.get('firstName')?.toString() ?? '';
    const lastName = formData.get('lastName')?.toString() ?? '';
    const email = formData.get('email')?.toString() ?? '';
    const subject = formData.get('subject')?.toString() ?? '';
    const message = formData.get('message')?.toString() ?? '';

    const normalizedFirstName = firstName.trim();
    const normalizedLastName = lastName.trim();
    const normalizedEmail = email.trim();
    const normalizedSubject = subject.trim();

    if (!normalizedFirstName || !normalizedEmail || !message.trim()) {
        return { error: 'Please fill in all required fields.' };
    }

    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
        return { error: 'Please use a valid email address.' };
    }

    try {
        createMessage({
            firstName: normalizedFirstName,
            lastName: normalizedLastName,
            email: normalizedEmail,
            subject: normalizedSubject,
            message,
        });

        // Send email notification
        // We only attempt to send if EMAIL_USER is configured to avoid errors in dev if not set
        if (process.env.EMAIL_USER) {
            await sendEmail({
                to: process.env.EMAIL_USER, // Send to yourself
                subject: `New Contact Form: ${subject || 'No Subject'}`,
                text: `
Name: ${firstName} ${lastName || ''}
Email: ${email}
Subject: ${subject}

Message:
${message}
                `,
            });
        }

        return { success: 'Thank you! Your message has been sent successfully.' };
    } catch (error) {
        console.error('Contact form submission error:', error);
        return { error: 'Something went wrong. Please try again later.' };
    }
}
