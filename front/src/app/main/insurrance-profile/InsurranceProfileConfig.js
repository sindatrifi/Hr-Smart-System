import InsurranceProfilePage from './InsurranceProfilePage';
import authRoles from '../../auth/authRoles';

const InsurranceProfileConfig = {
  settings: {
    settings: {
      layout: {
        config: {},
      },
    },
  },
  auth: authRoles.staff,
  routes: [
    {
      path: 'insurrance-profile/:id',
      element: <InsurranceProfilePage />,
    },
  ],
};

export default InsurranceProfileConfig;
