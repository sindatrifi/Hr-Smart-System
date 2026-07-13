import LeaveTypesListPage from './LeaveTypesListPage';
import authRoles from '../../auth/authRoles';

const LeaveTypesListConfig = {
  settings: {
    settings: {
      layout: {
        config: {},
      },
    },
  },
  auth: authRoles.rh,
  routes: [
    {
      path: 'leavetypeslist',
      element: <LeaveTypesListPage />,
    },
  ],
};

export default LeaveTypesListConfig;
