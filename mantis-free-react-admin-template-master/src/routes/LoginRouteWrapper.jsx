import { Navigate } from 'react-router-dom';
import { useAuth } from 'contexts/AuthContext';
import LoginPage from 'pages/auth/Login';

const LoginRouteWrapper = () => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard/default" replace />;
  }
  
  return <LoginPage />;
};

export default LoginRouteWrapper;

