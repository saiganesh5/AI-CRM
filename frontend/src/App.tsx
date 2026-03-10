import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import PrivateRoute from './components/layout/PrivateRoute';
import { AuthProvider } from './context/AuthContext';

// Lazy load pages
const Login = React.lazy(() => import('./pages/auth/Login'));
const Register = React.lazy(() => import('./pages/auth/Register'));
const Dashboard = React.lazy(() => import('./pages/dashboard/Dashboard'));
const Leads = React.lazy(() => import('./pages/leads/Leads'));
const Pipeline = React.lazy(() => import('./pages/pipeline/Pipeline'));
const Accounts = React.lazy(() => import('./pages/accounts/Accounts'));
const Emails = React.lazy(() => import('./pages/emails/Emails'));
const Meetings = React.lazy(() => import('./pages/meetings/Meetings'));
const Insights = React.lazy(() => import('./pages/insights/Insights'));

const LoadingFallback = () => (
  <div className="h-full w-full flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="leads" element={<Leads />} />
                <Route path="pipeline" element={<Pipeline />} />
                <Route path="accounts" element={<Accounts />} />
                <Route path="emails" element={<Emails />} />
                <Route path="meetings" element={<Meetings />} />
                <Route path="insights" element={<Insights />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;