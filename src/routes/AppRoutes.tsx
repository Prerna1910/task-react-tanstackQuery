import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';
import AdminDashboard from '../features/admin/AdminDashboard';
import ApplicantsPage from '../features/admin/ApplicantsPage';
import JobsPage from '../features/candidate/JobsPage';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  const getRootRedirect = () => {
    if (!user) {
      return <Navigate to="/login" replace />;
    }
    return user.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/jobs" replace />;
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/applicants/:jobId"
        element={
          <ProtectedRoute allowedRole="admin">
            <ApplicantsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs"
        element={
          <ProtectedRoute allowedRole="candidate">
            <JobsPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={getRootRedirect()} />
    </Routes>
  );
};

export default AppRoutes;
