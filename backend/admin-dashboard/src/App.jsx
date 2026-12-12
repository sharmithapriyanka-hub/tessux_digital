import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import { ForgotPasswordPage, LoginPage, ResetPasswordPage } from './pages/AuthPages';
import OverviewPage from './pages/OverviewPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import ClientsPage from './pages/ClientsPage';
import EnquiriesPage from './pages/EnquiriesPage';
import TestimonialsPage from './pages/TestimonialsPage';
import MessagesPage from './pages/MessagesPage';
import TeamPage from './pages/TeamPage';
import { SeoManagementPage, WebsiteContentPage } from './pages/WebsiteContentPage';
import MediaLibraryPage from './pages/MediaLibraryPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import UsersPage from './pages/UsersPage';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/enquiries" element={<EnquiriesPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/content" element={<WebsiteContentPage />} />
              <Route path="/media" element={<MediaLibraryPage />} />
              <Route path="/seo" element={<SeoManagementPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route element={<ProtectedRoute requireAdmin />}>
                <Route path="/users" element={<UsersPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  );
}
