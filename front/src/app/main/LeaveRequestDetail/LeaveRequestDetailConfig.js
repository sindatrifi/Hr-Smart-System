import LeaveRequestDetailPage from './LeaveRequestDetailPage';
import authRoles from '../../auth/authRoles';

const LeaveRequestDetailConfig = {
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
      path: 'LeaveRequestDetail/:id',
      element: <LeaveRequestDetailPage />,
    },
  ],
};

export default LeaveRequestDetailConfig;
