import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import { ToastContainer } from '@/components/ui/Toast'
import WelcomePopup from '@/components/ui/WelcomePopup'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WelcomePopup />
      <ToastContainer />
    </div>
  )
}