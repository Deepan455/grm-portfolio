import dbConnect from '@/lib/db';
import { sharkTankBusinesses, type SharkTankBusiness } from '@/lib/data/shark-tank';

interface BusinessRow {
    slug: string;
    data: string;
}

export const DEFAULT_BUSINESSES_PAGE_DESCRIPTION =
    'Explore business profiles, pitch details, review notes, and related links. Filter by country, category, show, investment, season, investor, or outcome.';

const BUSINESSES_PAGE_DESCRIPTION_KEY = 'businesses-page-description';
const BUSINESS_STOCK_IMAGE_MIGRATION_KEY = 'business-stock-images-v1';

function migrateMissingStarterBusinessLogos() {
    const db = dbConnect();
    if (db.prepare('SELECT 1 FROM app_state WHERE key = ?').get(BUSINESS_STOCK_IMAGE_MIGRATION_KEY)) return;

    const starterLogos = new Map(sharkTankBusinesses.map((business) => [business.slug, business.logo]));
    const migrate = db.transaction(() => {
        const rows = db.prepare('SELECT slug, data FROM businesses').all() as BusinessRow[];
        const update = db.prepare('UPDATE businesses SET data = ? WHERE slug = ?');

        for (const row of rows) {
            const business = deserializeBusiness(row);
            const starterLogo = starterLogos.get(row.slug);
            if (!business.logo && starterLogo) {
                update.run(JSON.stringify({ ...business, logo: starterLogo }), row.slug);
            }
        }

        db.prepare('INSERT INTO app_state (key, value) VALUES (?, ?)').run(BUSINESS_STOCK_IMAGE_MIGRATION_KEY, 'true');
    });

    migrate();
}

function ensureSeeded() {
    const db = dbConnect();
    const seedBusinesses = db.transaction(() => {
        const seeded = db.prepare('SELECT value FROM app_state WHERE key = ?').get('businesses-seeded');
        if (seeded) return;

        const insertBusiness = db.prepare('INSERT OR IGNORE INTO businesses (slug, data) VALUES (?, ?)');
        for (const business of sharkTankBusinesses) {
            insertBusiness.run(business.slug, JSON.stringify(business));
        }

        db.prepare('INSERT INTO app_state (key, value) VALUES (?, ?)').run('businesses-seeded', 'true');
    });

    seedBusinesses();
    migrateMissingStarterBusinessLogos();
}

function deserializeBusiness(row: BusinessRow): SharkTankBusiness {
    return JSON.parse(row.data) as SharkTankBusiness;
}

export function getBusinesses() {
    ensureSeeded();

    return dbConnect()
        .prepare('SELECT slug, data FROM businesses')
        .all()
        .map((row) => deserializeBusiness(row as BusinessRow))
        .sort((a, b) => a.companyName.localeCompare(b.companyName));
}

export function getBusinessBySlug(slug: string) {
    ensureSeeded();

    const row = dbConnect()
        .prepare('SELECT slug, data FROM businesses WHERE slug = ?')
        .get(slug) as BusinessRow | undefined;

    return row ? deserializeBusiness(row) : null;
}

export function createBusiness(business: SharkTankBusiness) {
    ensureSeeded();
    const result = dbConnect()
        .prepare('INSERT OR IGNORE INTO businesses (slug, data) VALUES (?, ?)')
        .run(business.slug, JSON.stringify(business));

    return result.changes > 0;
}

export function updateBusiness(originalSlug: string, business: SharkTankBusiness) {
    ensureSeeded();
    const db = dbConnect();
    const transaction = db.transaction(() => {
        if (business.slug !== originalSlug) {
            const duplicate = db.prepare('SELECT 1 FROM businesses WHERE slug = ?').get(business.slug);
            if (duplicate) return false;
        }

        const result = db.prepare('UPDATE businesses SET slug = ?, data = ? WHERE slug = ?')
            .run(business.slug, JSON.stringify(business), originalSlug);

        return result.changes > 0;
    });

    return transaction();
}

export function deleteBusiness(slug: string) {
    ensureSeeded();
    const result = dbConnect()
        .prepare('DELETE FROM businesses WHERE slug = ?')
        .run(slug);

    return result.changes > 0;
}

export function getBusinessesPageDescription() {
    const row = dbConnect()
        .prepare('SELECT value FROM app_state WHERE key = ?')
        .get(BUSINESSES_PAGE_DESCRIPTION_KEY) as { value: string } | undefined;

    return row?.value ?? DEFAULT_BUSINESSES_PAGE_DESCRIPTION;
}

export function setBusinessesPageDescription(description: string) {
    dbConnect()
        .prepare(`
            INSERT INTO app_state (key, value)
            VALUES (?, ?)
            ON CONFLICT(key) DO UPDATE SET value = excluded.value
        `)
        .run(BUSINESSES_PAGE_DESCRIPTION_KEY, description);
}
