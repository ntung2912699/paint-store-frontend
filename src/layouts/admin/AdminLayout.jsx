import { Outlet } from 'react-router-dom';
import Header from '@/components/admin/Header';
import Footer from '@/components/admin/Footer';

export default function AdminLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
