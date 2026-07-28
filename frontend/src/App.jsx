import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from './components/ErrorBoundary';
import AnalyticsManager from './components/AnalyticsManager';
import { AuthProvider } from './context/AuthContext';

import DashboardLayout from './components/Layout/DashboardLayout';
import PublisherGuard from './guards/PublisherGuard';
import StorefrontLayout from './components/Layout/StorefrontLayout';
import ClientGuard from './guards/ClientGuard';
import ClientLayout from './components/Layout/ClientLayout';
import AdminGuard from './guards/AdminGuard';
import AdminLayout from './components/Layout/AdminLayout';

// Error Pages
import NotFound from './pages/error/NotFound';
import Forbidden from './pages/error/Forbidden';

// Client Lazy Routes
const MarketplaceHome = lazy(() => import('./pages/client/MarketplaceHome'));
const AllProjects = lazy(() => import('./pages/client/AllProjects'));
const Search = lazy(() => import('./pages/client/Search'));
const Wishlist = lazy(() => import('./pages/client/Wishlist'));
const ProjectDetails = lazy(() => import('./pages/client/ProjectDetails'));
const Checkout = lazy(() => import('./pages/client/Checkout'));
const CheckoutSuccess = lazy(() => import('./pages/client/CheckoutSuccess'));
const Pricing = lazy(() => import('./pages/client/Pricing'));

// Legal Routes
const Terms = lazy(() => import('./pages/legal/Terms'));
const Privacy = lazy(() => import('./pages/legal/Privacy'));
const Refund = lazy(() => import('./pages/legal/Refund'));
const Shipping = lazy(() => import('./pages/legal/Shipping'));
const Contact = lazy(() => import('./pages/legal/Contact'));
const FAQ = lazy(() => import('./pages/legal/FAQ'));

// Auth Routes
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));

// Client Dashboard Routes
const ClientDashboardHome = lazy(() => import('./pages/client/dashboard/DashboardHome'));
const ClientOrders = lazy(() => import('./pages/client/dashboard/Orders'));
const ClientSubscriptions = lazy(() => import('./pages/client/dashboard/Subscriptions'));
const ClientActivityLog = lazy(() => import('./pages/client/dashboard/ActivityLog'));

// Admin Dashboard Routes
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('./pages/admin/UserManagement'));
const AdminPublishers = lazy(() => import('./pages/admin/PublisherManagement'));
const AdminProjects = lazy(() => import('./pages/admin/ProjectManagement'));
const AdminFinance = lazy(() => import('./pages/admin/FinanceManagement'));
const AdminReports = lazy(() => import('./pages/admin/Reports'));

// Lazy loading pages for Code Splitting
const DashboardHome = lazy(() => import('./pages/publisher/DashboardHome'));
const Profile = lazy(() => import('./pages/publisher/Profile'));
const Projects = lazy(() => import('./pages/publisher/Projects'));
const UploadProject = lazy(() => import('./pages/publisher/UploadProject'));
const DraftProjects = lazy(() => import('./pages/publisher/DraftProjects'));
const PublishedProjects = lazy(() => import('./pages/publisher/PublishedProjects'));
const PendingApproval = lazy(() => import('./pages/publisher/PendingApproval'));
const RejectedProjects = lazy(() => import('./pages/publisher/RejectedProjects'));
const Analytics = lazy(() => import('./pages/publisher/Analytics'));
const Wallet = lazy(() => import('./pages/publisher/Wallet'));
const Withdrawals = lazy(() => import('./pages/publisher/Withdrawals'));
const Notifications = lazy(() => import('./pages/publisher/Notifications'));
const Reviews = lazy(() => import('./pages/publisher/Reviews'));
const Settings = lazy(() => import('./pages/publisher/Settings'));
const Support = lazy(() => import('./pages/publisher/Support'));

const LoadingFallback = () => <div style={{ padding: '2rem', color: 'var(--muted)', textAlign: 'center' }}>Loading...</div>;

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <Router>
          {/* Initialize Analytics (IDs would come from env vars in production) */}
          <AnalyticsManager googleAnalyticsId={import.meta.env.VITE_GA_ID} clarityId={import.meta.env.VITE_CLARITY_ID} />
          <Routes>
            {/* Public Storefront Routes */}
            <Route path="/" element={<StorefrontLayout />}>
              <Route index element={<Suspense fallback={<LoadingFallback />}><MarketplaceHome /></Suspense>} />
              <Route path="projects" element={<Suspense fallback={<LoadingFallback />}><AllProjects /></Suspense>} />
              <Route path="search" element={<Suspense fallback={<LoadingFallback />}><Search /></Suspense>} />
              <Route path="wishlist" element={<Suspense fallback={<LoadingFallback />}><Wishlist /></Suspense>} />
              <Route path="pricing" element={<Suspense fallback={<LoadingFallback />}><Pricing /></Suspense>} />
              <Route path="project/:id" element={<Suspense fallback={<LoadingFallback />}><ProjectDetails /></Suspense>} />
              <Route path="checkout/:id" element={<Suspense fallback={<LoadingFallback />}><Checkout /></Suspense>} />
              <Route path="checkout/success" element={<Suspense fallback={<LoadingFallback />}><CheckoutSuccess /></Suspense>} />
              <Route path="login" element={<Suspense fallback={<LoadingFallback />}><Login /></Suspense>} />
              <Route path="register" element={<Suspense fallback={<LoadingFallback />}><Register /></Suspense>} />
              <Route path="forgot-password" element={<Suspense fallback={<LoadingFallback />}><ForgotPassword /></Suspense>} />
              <Route path="reset-password" element={<Suspense fallback={<LoadingFallback />}><ResetPassword /></Suspense>} />
              
              {/* Legal Routes */}
              <Route path="terms" element={<Suspense fallback={<LoadingFallback />}><Terms /></Suspense>} />
              <Route path="privacy" element={<Suspense fallback={<LoadingFallback />}><Privacy /></Suspense>} />
              <Route path="refund" element={<Suspense fallback={<LoadingFallback />}><Refund /></Suspense>} />
              <Route path="shipping" element={<Suspense fallback={<LoadingFallback />}><Shipping /></Suspense>} />
              <Route path="contact" element={<Suspense fallback={<LoadingFallback />}><Contact /></Suspense>} />
              <Route path="faq" element={<Suspense fallback={<LoadingFallback />}><FAQ /></Suspense>} />
            </Route>
            
            {/* Secure Client Dashboard Routes */}
            <Route path="/client" element={
              <ClientGuard>
                <ClientLayout />
              </ClientGuard>
            }>
              <Route index element={<Suspense fallback={<LoadingFallback />}><ClientDashboardHome /></Suspense>} />
              <Route path="orders" element={<Suspense fallback={<LoadingFallback />}><ClientOrders /></Suspense>} />
              <Route path="subscriptions" element={<Suspense fallback={<LoadingFallback />}><ClientSubscriptions /></Suspense>} />
              <Route path="activity" element={<Suspense fallback={<LoadingFallback />}><ClientActivityLog /></Suspense>} />
              {/* Mocks for empty pages */}
              <Route path="invoices" element={<Suspense fallback={<LoadingFallback />}><ClientOrders /></Suspense>} />
              <Route path="profile" element={<Suspense fallback={<LoadingFallback />}><ClientDashboardHome /></Suspense>} />
              <Route path="security" element={<Suspense fallback={<LoadingFallback />}><ClientActivityLog /></Suspense>} />
              <Route path="notifications" element={<Suspense fallback={<LoadingFallback />}><ClientDashboardHome /></Suspense>} />
            </Route>

            {/* Publisher Protected Routes */}
            <Route path="/publisher" element={
              <PublisherGuard>
                <DashboardLayout />
              </PublisherGuard>
            }>
              <Route index element={<Suspense fallback={<LoadingFallback />}><DashboardHome /></Suspense>} />
              <Route path="profile" element={<Suspense fallback={<LoadingFallback />}><Profile /></Suspense>} />
              <Route path="projects" element={<Suspense fallback={<LoadingFallback />}><Projects /></Suspense>} />
              <Route path="projects/upload" element={<Suspense fallback={<LoadingFallback />}><UploadProject /></Suspense>} />
              <Route path="projects/drafts" element={<Suspense fallback={<LoadingFallback />}><DraftProjects /></Suspense>} />
              <Route path="projects/published" element={<Suspense fallback={<LoadingFallback />}><PublishedProjects /></Suspense>} />
              <Route path="projects/pending" element={<Suspense fallback={<LoadingFallback />}><PendingApproval /></Suspense>} />
              <Route path="projects/rejected" element={<Suspense fallback={<LoadingFallback />}><RejectedProjects /></Suspense>} />
              <Route path="analytics" element={<Suspense fallback={<LoadingFallback />}><Analytics /></Suspense>} />
              <Route path="wallet" element={<Suspense fallback={<LoadingFallback />}><Wallet /></Suspense>} />
              <Route path="withdrawals" element={<Suspense fallback={<LoadingFallback />}><Withdrawals /></Suspense>} />
              <Route path="notifications" element={<Suspense fallback={<LoadingFallback />}><Notifications /></Suspense>} />
              <Route path="reviews" element={<Suspense fallback={<LoadingFallback />}><Reviews /></Suspense>} />
              <Route path="settings" element={<Suspense fallback={<LoadingFallback />}><Settings /></Suspense>} />
              <Route path="support" element={<Suspense fallback={<LoadingFallback />}><Support /></Suspense>} />
            </Route>
            
            {/* Secure Admin Dashboard Routes */}
            <Route path="/admin" element={
              <AdminGuard>
                <AdminLayout />
              </AdminGuard>
            }>
              <Route index element={<Suspense fallback={<LoadingFallback />}><AdminDashboard /></Suspense>} />
              <Route path="users" element={<Suspense fallback={<LoadingFallback />}><AdminUsers /></Suspense>} />
              <Route path="publishers" element={<Suspense fallback={<LoadingFallback />}><AdminPublishers /></Suspense>} />
              <Route path="projects" element={<Suspense fallback={<LoadingFallback />}><AdminProjects /></Suspense>} />
              
              <Route path="finance" element={<Suspense fallback={<LoadingFallback />}><AdminFinance /></Suspense>} />
              <Route path="reports" element={<Suspense fallback={<LoadingFallback />}><AdminReports /></Suspense>} />
            </Route>

            {/* Error Routes */}
            <Route path="/403" element={<Forbidden />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </Router>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default function AppWrapper() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
