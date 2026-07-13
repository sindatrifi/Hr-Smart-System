import authRoles from '../../auth/authRoles';
import WorkModeList from './WorkModeList';
const WorkModeListConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.staff,
  routes: [
    {
      path: 'work-mode-list',
      element: <WorkModeList/>,
    },
  ],
};

export default WorkModeListConfig;