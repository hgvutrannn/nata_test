import LoginRouteWrapper from './LoginRouteWrapper';

// ==============================|| AUTH ROUTING ||============================== //

const LoginRoutes = {
  path: '/',
  children: [
    {
      path: '/',
      children: [
        {
          path: '/login',
          element: <LoginRouteWrapper />
        }
      ]
    }
  ]
};

export default LoginRoutes;
