import { ManagedContentList } from '@/components/admin/ManagedContentList';
import { getManagedContent } from '@/lib/managed-content';

export const dynamic = 'force-dynamic';

export default function AdminTestimonialsPage() {
    return <ManagedContentList kind="testimonials" records={getManagedContent('testimonials')} />;
}
