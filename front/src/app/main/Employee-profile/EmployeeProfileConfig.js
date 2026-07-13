import EmployeeProfilePage from './EmployeeProfilePage';
import authRoles from '../../auth/authRoles';

const EmployeeProfileConfig = {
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
      path: 'employee-profile/:id',
      element: <EmployeeProfilePage />,
    },
  ],
};

export default EmployeeProfileConfig;