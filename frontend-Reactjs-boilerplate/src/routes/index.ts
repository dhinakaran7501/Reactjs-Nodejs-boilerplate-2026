import { createBrowserRouter } from 'react-router-dom';
import { AuthRoutes } from './AuthRoutes';
import { HomeRoutes } from './HomeRoutes';

export const router = createBrowserRouter([...AuthRoutes, ...HomeRoutes]);
