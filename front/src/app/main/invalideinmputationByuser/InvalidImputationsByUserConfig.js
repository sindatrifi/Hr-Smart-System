import InvalidImputationsByUserPage from './InvalidImputationsByUserPage';
import authRoles from '../../auth/authRoles';

const InvalidImputationsByUserConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.user,
  routes: [
    {
      path: 'imputations/valid/:userId',
      element: <InvalidImputationsByUserPage />,
    },
  ],
};

export default InvalidImputationsByUserConfig;
