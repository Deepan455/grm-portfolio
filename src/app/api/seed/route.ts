import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';

export async function GET() {
    try {
        const db = dbConnect();

        const samplePosts = [
            {
                title: 'Getting Started with Next.js 16',
                slug: 'getting-started-with-nextjs-16',
                excerpt: 'Next.js 16 introduces amazing features like TurboPack and Server Actions.',
                content: '# Getting Started with Next.js 16\n\nNext.js 16 is here, and it is faster than ever...',
                coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee',
                date: new Date(),
                author: 'Alex Sterling',
            },
            {
                title: 'Why SQLite Works for Portfolios',
                slug: 'sqlite-for-portfolios',
                excerpt: 'SQLite offers a simple, reliable database for content-focused portfolio sites.',
                content: '# Why SQLite?\n\nSQLite keeps portfolio data simple and reliable without requiring a separate database server...',
                coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c',
                date: new Date(),
                author: 'Alex Sterling',
            },
            {
                title: 'Mastering TypeScript in 2025',
                slug: 'mastering-typescript-2025',
                excerpt: 'TypeScript continues to dominate. Here are the latest tips and tricks.',
                content: '# TypeScript Tips\n\nTypeScript helps catch errors early and improves code quality...',
                coverImage: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159',
                date: new Date(),
                author: 'Alex Sterling',
            },
        ];

        const insertPost = db.prepare(`
            INSERT OR IGNORE INTO posts (
                title, slug, excerpt, content, coverImage, date, author, seoTitle, seoDescription
            ) VALUES (
                @title, @slug, @excerpt, @content, @coverImage, @date, @author, NULL, NULL
            )
        `);
        const seedPosts = db.transaction(() => {
            let inserted = 0;
            for (const post of samplePosts) {
                inserted += insertPost.run({
                    ...post,
                    date: post.date.toISOString(),
                }).changes;
            }
            return inserted;
        });
        const inserted = seedPosts();

        return NextResponse.json({
            message: `Database seeded successfully; ${inserted} new posts added.`,
            inserted,
        });
    } catch (error) {
        console.error('Seeding error:', error);
        return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
    }
}
