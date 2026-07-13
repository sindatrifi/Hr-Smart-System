import EditPhase from './EditPhase';
import authRoles from '../../auth/authRoles';

const EditPhaseConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.manager,
  routes: [
    {
      path: 'editphase/:projectId/:phaseId',
      element: <EditPhase />,
    },
  ],
};

export default EditPhaseConfig;