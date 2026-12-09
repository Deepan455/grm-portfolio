import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import dbConnect from '@/lib/db';
import { products, type Product } from '@/lib/data/products';
import { services, type Service } from '@/lib/data/services';
import { testimonials, type Testimonial } from '@/lib/data/testimonials';

export type ManagedContentKind = 'products' | 'services' | 'testimonials';
const managedContentKinds: ReadonlySet<string> = new Set(['products', 'services', 'testimonials']);

export function isManagedContentKind(value: string): value is ManagedContentKind {
    return managedContentKinds.has(value);
}

export interface ManagedContentMap {
    products: Product;
    services: Service;
    testimonials: Testimonial;
}

export type ManagedContentRecord = ManagedContentMap[ManagedContentKind];

const starterContent = { products, services, testimonials };
const idPrefixes: Record<ManagedContentKind, string> = {
    products: 'prod',
    services: 'svc',
    testimonials: 'testimonial',
};
const PRODUCT_IMAGE_MIGRATION_KEY = 'managed-content-stock-images-v1';

function isMissingStarterImage(path: string) {
    return path.startsWith('/products/')
        && !existsSync(join(process.cwd(), 'public', path.slice(1)));
}

function migrateMissingStarterProductImages() {
    const db = dbConnect();
    if (db.prepare('SELECT 1 FROM app_state WHERE key = ?').get(PRODUCT_IMAGE_MIGRATION_KEY)) return;

    const starterProducts = new Map(products.map((product) => [product.id, product]));
    const migrate = db.transaction(() => {
        const rows = db.prepare('SELECT id, data FROM managed_content WHERE kind = ?').all('products') as { id: string; data: string }[];
        const update = db.prepare('UPDATE managed_content SET data = ? WHERE kind = ? AND id = ?');

        for (const row of rows) {
            const starter = starterProducts.get(row.id);
            if (!starter) continue;

            const product = JSON.parse(row.data) as Product;
            const logo = isMissingStarterImage(product.logo) ? starter.logo : product.logo;
            const screenshot = isMissingStarterImage(product.screenshot) ? starter.screenshot : product.screenshot;
            const gallery = product.gallery.map((image, index) => (
                isMissingStarterImage(image) ? starter.gallery[index] ?? starter.screenshot : image
            ));

            if (logo !== product.logo || screenshot !== product.screenshot || gallery.some((image, index) => image !== product.gallery[index])) {
                update.run(JSON.stringify({ ...product, logo, screenshot, gallery }), 'products', row.id);
            }
        }

        db.prepare('INSERT INTO app_state (key, value) VALUES (?, ?)').run(PRODUCT_IMAGE_MIGRATION_KEY, 'true');
    });

    migrate();
}

function getSlug(kind: ManagedContentKind, record: ManagedContentRecord) {
    if (kind === 'testimonials') return record.id;
    if ('slug' in record) return record.slug;
    throw new Error(`Managed ${kind} content must have a slug.`);
}

function ensureSeeded<K extends ManagedContentKind>(kind: K) {
    const db = dbConnect();
    const marker = `managed-content-${kind}-seeded`;
    const alreadySeeded = db.prepare('SELECT 1 FROM app_state WHERE key = ?').get(marker);
    if (!alreadySeeded) {
        const seed = db.transaction(() => {
            const checkAgain = db.prepare('SELECT 1 FROM app_state WHERE key = ?').get(marker);
            if (checkAgain) return;

            const insert = db.prepare(`
                INSERT OR IGNORE INTO managed_content (kind, id, slug, data)
                VALUES (?, ?, ?, ?)
            `);
            for (const record of starterContent[kind]) {
                insert.run(kind, record.id, getSlug(kind, record), JSON.stringify(record));
            }

            db.prepare('INSERT INTO app_state (key, value) VALUES (?, ?)')
                .run(marker, 'true');
        });
        seed();
    }

    if (kind === 'products') migrateMissingStarterProductImages();
}

export function getManagedContent<K extends ManagedContentKind>(kind: K): ManagedContentMap[K][] {
    ensureSeeded(kind);
    const rows = dbConnect()
        .prepare('SELECT data FROM managed_content WHERE kind = ? ORDER BY rowid')
        .all(kind) as { data: string }[];

    return rows.map(({ data }) => JSON.parse(data) as ManagedContentMap[K]);
}

export function getManagedContentById<K extends ManagedContentKind>(
    kind: K,
    id: string,
): ManagedContentMap[K] | null {
    ensureSeeded(kind);
    const row = dbConnect()
        .prepare('SELECT data FROM managed_content WHERE kind = ? AND id = ?')
        .get(kind, id) as { data: string } | undefined;

    return row ? JSON.parse(row.data) as ManagedContentMap[K] : null;
}

export function getManagedContentBySlug<K extends 'products' | 'services'>(
    kind: K,
    slug: string,
): ManagedContentMap[K] | null {
    ensureSeeded(kind);
    const row = dbConnect()
        .prepare('SELECT data FROM managed_content WHERE kind = ? AND slug = ?')
        .get(kind, slug) as { data: string } | undefined;

    return row ? JSON.parse(row.data) as ManagedContentMap[K] : null;
}

export function createManagedContent<K extends ManagedContentKind>(
    kind: K,
    record: ManagedContentMap[K],
) {
    ensureSeeded(kind);
    const result = dbConnect()
        .prepare(`
            INSERT OR IGNORE INTO managed_content (kind, id, slug, data)
            VALUES (?, ?, ?, ?)
        `)
        .run(kind, record.id, getSlug(kind, record), JSON.stringify(record));

    return result.changes > 0;
}

export function updateManagedContent<K extends ManagedContentKind>(
    kind: K,
    originalId: string,
    record: ManagedContentMap[K],
) {
    ensureSeeded(kind);
    const db = dbConnect();
    const update = db.transaction(() => {
        const current = db.prepare('SELECT 1 FROM managed_content WHERE kind = ? AND id = ?')
            .get(kind, originalId);
        if (!current) return false;

        const conflictingSlug = db.prepare(`
            SELECT 1 FROM managed_content
            WHERE kind = ? AND slug = ? AND id != ?
        `).get(kind, getSlug(kind, record), originalId);
        if (conflictingSlug) return false;

        return db.prepare(`
            UPDATE managed_content
            SET slug = ?, data = ?
            WHERE kind = ? AND id = ?
        `).run(getSlug(kind, record), JSON.stringify(record), kind, originalId).changes > 0;
    });

    return update();
}

export function deleteManagedContent(kind: ManagedContentKind, id: string) {
    ensureSeeded(kind);
    return dbConnect()
        .prepare('DELETE FROM managed_content WHERE kind = ? AND id = ?')
        .run(kind, id)
        .changes > 0;
}

export function createManagedContentId(kind: ManagedContentKind) {
    return `${idPrefixes[kind]}-${randomUUID()}`;
}
