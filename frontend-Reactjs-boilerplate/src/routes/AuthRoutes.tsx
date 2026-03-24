import { RouteObject } from 'react-router-dom';
import { AuthLazyComponents } from '../utils/lazyComponents';
import { AuthMiddleware } from './middlewares/privateRoute';

export const AuthRoutes: RouteObject[] = [
  {
    element: <AuthMiddleware mode="public" />,
    children: [
      {
        path: '/login',
        element: <AuthLazyComponents.Login />,
        handle: {
          title: 'Login',
          icon: '/assets/images/login.png',
        },
      },
      {
        path: '/signup',
        element: <AuthLazyComponents.Signup />,
      },
      {
        path: '/forgot-password',
        element: <AuthLazyComponents.ForgotPassword />,
      },
      {
        path: '/reset-password',
        element: <AuthLazyComponents.ResetPassword />,
      },
    ],
  },
];
