import authRoles from '../../auth/authRoles';
import AddWorkMode from './AddWorkMode';
const WorkModeConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.staff,
  routes: [
    {
      path: 'add-work-mode',
      element: <AddWorkMode/>,
    },
  ],
};

export default WorkModeConfig;