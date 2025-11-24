import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { Shell } from './components/layout/Shell';
import { LuxLoader } from './components/ui/LuxLoader';

const Landing = lazy(() => import('./pages/LandingPage'));
const Workspace = lazy(() => import('./pages/WorkspacePage'));
const Folders = lazy(() => import('./pages/FoldersPage'));
const Settings = lazy(() => import('./pages/SettingsPage'));
const Login = lazy(() => import('./pages/Auth/LoginPage'));
const Register = lazy(() => import('./pages/Auth/RegisterPage'));
const Forgot = lazy(() => import('./pages/Auth/ForgotPasswordPage'));

function App() {
  return (
    <Suspense fallback={<LuxLoader variant="page" />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<Shell />}>
          <Route
            path="/workspace"
            element={
              <ProtectedRoute>
                <Workspace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/folders"
            element={
              <ProtectedRoute>
                <Folders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<Forgot />} />
      </Routes>
    </Suspense>
  );
}

export default App;
