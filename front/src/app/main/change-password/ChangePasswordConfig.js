import ChangePasswordPage from './ChangePasswordPage';
import authRoles from '../../auth/authRoles';

const ChangePasswordConfig = {
  settings: {
    settings: {
      layout: {
        config: {},
      },
    },
  },
  auth: authRoles.user,
  routes: [
    {
      path: 'Change-Password',
      element: <ChangePasswordPage />,
    },
  ],
};

export default ChangePasswordConfig;
