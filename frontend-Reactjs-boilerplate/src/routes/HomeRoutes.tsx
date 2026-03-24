import { RouteObject } from 'react-router-dom';
import MainLayout from '../pages';
import { AuthMiddleware } from './middlewares/privateRoute';

export const HomeRoutes: RouteObject[] = [
  {
    path: '/',
    element: <AuthMiddleware mode="private" />,
    children: [
      {
        index: true,
        element: <MainLayout />,
      },
    ],
  },
];
