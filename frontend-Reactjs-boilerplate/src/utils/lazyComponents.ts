import { lazy } from 'react';
import { withLazy } from './helpers';

export const AuthLazyComponents = {
  Login: withLazy(lazy(() => import('../layouts/Login'))),
  Signup: withLazy(lazy(() => import('../layouts/Signup'))),
  ForgotPassword: withLazy(lazy(() => import('../layouts/ForgotPassword'))),
  ResetPassword: withLazy(lazy(() => import('../layouts/ResetPassword'))),
};

export const NavbarLazyComponents = {
  Navbar: withLazy(lazy(() => import('../layouts/Navbar'))),
};
