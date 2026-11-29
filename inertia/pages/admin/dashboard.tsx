import { AdminLayout } from '@/components/layout/admin-layout'

export default function Dashboard() {
  return <AdminLayout breadcrumbs={[{ label: 'Dashboard', href: '/' }]}></AdminLayout>
}
