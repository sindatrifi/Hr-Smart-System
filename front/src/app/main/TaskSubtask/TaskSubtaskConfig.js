import TaskSubtaskPage from './TaskSubtaskPage';
import authRoles from '../../auth/authRoles';

const TaskSubtaskConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.staff,
  routes: [
    {
      path: 'tasks/:parentTaskId/subtasks',
      element: <TaskSubtaskPage />,
    },
  ],
};

export default TaskSubtaskConfig;
