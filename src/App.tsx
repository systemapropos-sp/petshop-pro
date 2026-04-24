import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Login } from '@/pages/Login';
import PublicCatalog from '@/pages/PublicCatalog';
import { ProductDetail } from '@/components/public/ProductDetail';
import { Checkout } from '@/components/public/Checkout';
import TrackOrder from '@/pages/TrackOrder';
import { AdminDashboard } from '@/pages/AdminDashboard';

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<PublicCatalog />} />
          <Route path="/catalogo" element={<PublicCatalog />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/track" element={<TrackOrder />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
      <Toaster position="top-right" richColors />
    </>
  );
}
