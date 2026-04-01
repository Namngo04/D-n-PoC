import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import ErrorBoundary from './components/ErrorBoundary';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfileLayout from './pages/ProfileLayout';
import AccountInfo from './pages/AccountInfo';
import OrderHistoryPage from './pages/OrderHistoryPage';
import OrderDetailPage from './pages/OrderDetailPage'; // Import component mới
import AdminPage from './pages/AdminPage';

function App() {
    return (
        <ErrorBoundary>
            <ToastProvider>
                <AuthProvider>
                    <CartProvider>
                        <Router>
                            <Navbar />
                            <main className="min-h-screen bg-[#f5f5f5]">
                                <AnimatePresence mode="wait">
                                    <Routes>
                                        <Route path="/" element={<HomePage />} />
                                        <Route path="/product/:id" element={<ProductDetailPage />} />
                                        <Route path="/cart" element={<CartPage />} />
                                        <Route path="/checkout" element={<CheckoutPage />} />
                                        <Route path="/profile" element={<ProfileLayout />}>
                                            <Route index element={<AccountInfo />} />
                                            <Route path="orders" element={<OrderHistoryPage />} />
                                            <Route path="orders/:orderNumber" element={<OrderDetailPage />} /> {/* Thêm route chi tiết */}
                                        </Route>
                                        <Route path="/admin" element={<AdminPage />} />
                                    </Routes>
                                </AnimatePresence>
                            </main>
                        </Router>
                    </CartProvider>
                </AuthProvider>
            </ToastProvider>
        </ErrorBoundary>
    );
}

export default App;