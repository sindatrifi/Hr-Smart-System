import AddPhase from './AddPhase';
import authRoles from '../../auth/authRoles';

const AddPhaseConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.manager,
  routes: [
    {
      path: 'addphase/:projectId',
      element: <AddPhase />,
    },
  ],
};

export default AddPhaseConfig;
