import ClientListPage from './ClientListPage';
import authRoles from '../../auth/authRoles';

const ClientListConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.user, // 🔐 modifie selon ton système d'auth (admin, user, etc.)
  routes: [
    {
      path: 'clients',
      element: <ClientListPage />,
    },
  ],
};

export default ClientListConfig;
