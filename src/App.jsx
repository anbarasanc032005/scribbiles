import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import AtelierDrawer from './components/AtelierDrawer';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AuthGatePage from './pages/AuthGatePage';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BagPage from './pages/BagPage';
import CheckoutPage from './pages/CheckoutPage';
import WishlistPage from './pages/WishlistPage';
import AccountPage from './pages/AccountPage';
import InfoPage from './pages/InfoPage';
import CollectionsPage from './pages/CollectionsPage';
import Studio3DPage from './pages/Studio3DPage';
import BespokePage from './pages/BespokePage';
import SizeGuidePage from './pages/SizeGuidePage';
import TrackOrderPage from './pages/TrackOrderPage';
import AdminPage from './pages/AdminPage';

function AppShell() {
  const { auth, isAdmin, route } = useStore();

  // First entry gate: only show Customer Login & Admin Login until authenticated
  if (!auth) {
    return (
      <>
        <AuthGatePage />
        <Toast />
      </>
    );
  }

  const renderScreen = () => {
    switch (route.screen) {
      case 'collections':
        return <CollectionsPage />;
      case 'studio3d':
        return <Studio3DPage />;
      case 'bespoke':
        return <BespokePage />;
      case 'size-guide':
        return <SizeGuidePage />;
      case 'track-order':
        return <TrackOrderPage />;
      case 'admin':
        return isAdmin ? <AdminPage /> : <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'bag':
        return <BagPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'account':
        return <AccountPage />;
      case 'story':
      case 'care':
      case 'delivery':
      case 'contact':
        return <InfoPage page={route.screen} />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased flex flex-col min-h-screen relative">
      <Header />
      <AtelierDrawer />
      <main className="flex flex-col relative w-full pt-16 pb-24 md:pb-12 bg-surface flex-grow">
        {renderScreen()}
        {route.screen !== 'product' && route.screen !== 'checkout' && <Footer />}
      </main>
      <BottomNav />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
