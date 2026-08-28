import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartSidebar from './CartSidebar';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main id="app">
        <Outlet />
      </main>
      <CartSidebar />
      <Footer />
    </>
  );
}
