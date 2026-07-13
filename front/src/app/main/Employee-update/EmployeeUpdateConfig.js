import EmployeeUpdatePage from './EmployeeUpdatePage' ;
import authRoles from '../../auth/authRoles';

const EmployeeUpdateConfig = {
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
      path: 'Employee-update/:id',
      element: <EmployeeUpdatePage />,
    },
  ],
};

export default EmployeeUpdateConfig;
