import { Navigate, Outlet } from 'react-router-dom';
import { credentials } from '../../config/envConfig';
import { loadFromLocalStorage } from '../../utils/helpers';

type AuthMiddlewareProps = {
  mode: 'private' | 'public';
};

export const AuthMiddleware = ({ mode }: AuthMiddlewareProps) => {
  const cookieData = loadFromLocalStorage(credentials, true);

  if (mode === 'private') {
    return cookieData ? <Outlet /> : <Navigate to="/login" replace />;
  }

  if (mode === 'public') {
    return !cookieData ? <Outlet /> : <Navigate to="/" replace />;
  }

  return <Outlet />;
};
