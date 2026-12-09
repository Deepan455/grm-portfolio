import { ManagedContentList } from '@/components/admin/ManagedContentList';
import { getManagedContent } from '@/lib/managed-content';

export const dynamic = 'force-dynamic';

export default function AdminProductsPage() {
    return <ManagedContentList kind="products" records={getManagedContent('products')} />;
}
