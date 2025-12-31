import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import ProtectedRoute from './ProtectedRoute';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

// render - Management pages
const UsersPage = Loadable(lazy(() => import('pages/users')));
const LandOwnersPage = Loadable(lazy(() => import('pages/land-owners')));
const ForestAreasPage = Loadable(lazy(() => import('pages/forest-areas')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <ProtectedRoute><DashboardDefault /></ProtectedRoute>
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <ProtectedRoute><DashboardDefault /></ProtectedRoute>
        }
      ]
    },
    {
      path: 'users',
      element: <ProtectedRoute requireAdmin><UsersPage /></ProtectedRoute>
    },
    {
      path: 'land-owners',
      element: <ProtectedRoute><LandOwnersPage /></ProtectedRoute>
    },
    {
      path: 'forest-areas',
      element: <ProtectedRoute><ForestAreasPage /></ProtectedRoute>
    }
  ]
};

export default MainRoutes;
