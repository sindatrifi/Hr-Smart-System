import TaskListByPhasePage from './TaskListByPhasePage';
import authRoles from '../../auth/authRoles';

const TaskListByPhaseConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.user,
  routes: [
    {
      path: 'phasetasks/:phaseId',
      element: <TaskListByPhasePage />,
    },
  ],
};

export default TaskListByPhaseConfig;
