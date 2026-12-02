import dbConnect from '@/lib/db';

export interface PostRecord {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    coverImage: string;
    date: string;
    author: string;
    seoTitle: string | null;
    seoDescription: string | null;
}

export type PostInput = Omit<PostRecord, 'id'>;

export function getPosts() {
    return dbConnect()
        .prepare('SELECT * FROM posts ORDER BY date DESC, id DESC')
        .all() as PostRecord[];
}

export function getPostById(id: string) {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1) {
        return null;
    }

    return dbConnect()
        .prepare('SELECT * FROM posts WHERE id = ?')
        .get(numericId) as PostRecord | undefined ?? null;
}

export function getPostBySlug(slug: string) {
    return dbConnect()
        .prepare('SELECT * FROM posts WHERE slug = ?')
        .get(slug) as PostRecord | undefined ?? null;
}

export function createPost(post: PostInput) {
    const result = dbConnect()
        .prepare(`
            INSERT INTO posts (
                title, slug, excerpt, content, coverImage, date, author, seoTitle, seoDescription
            ) VALUES (
                @title, @slug, @excerpt, @content, @coverImage, @date, @author, @seoTitle, @seoDescription
            )
        `)
        .run(post);

    return Number(result.lastInsertRowid);
}

export function updatePost(id: string, post: Omit<PostInput, 'date'>) {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1) {
        return false;
    }

    const result = dbConnect()
        .prepare(`
            UPDATE posts
            SET title = @title,
                slug = @slug,
                excerpt = @excerpt,
                content = @content,
                coverImage = @coverImage,
                author = @author,
                seoTitle = @seoTitle,
                seoDescription = @seoDescription
            WHERE id = @id
        `)
        .run({ ...post, id: numericId });

    return result.changes > 0;
}

export function deletePost(id: string) {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || numericId < 1) {
        return false;
    }

    const result = dbConnect()
        .prepare('DELETE FROM posts WHERE id = ?')
        .run(numericId);
    return result.changes > 0;
}
