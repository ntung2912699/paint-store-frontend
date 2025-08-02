import { Outlet } from 'react-router-dom';
import Header from '@/components/client/Header';
import Footer from '@/components/client/Footer';

export default function ClientLayout() {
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
