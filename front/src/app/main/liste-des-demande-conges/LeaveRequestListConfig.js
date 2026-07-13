import LeaveRequestListPage from './LeaveRequestListPage';
import authRoles from '../../auth/authRoles';

const LeaveRequestListConfig = {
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
      path: 'demande-conge-list',
      element: <LeaveRequestListPage />,
    },
  ],
};

export default LeaveRequestListConfig;
