import AddTask from './AddTask';
import authRoles from '../../auth/authRoles';

const AddTaskConfig = {
  settings: {
    settings: {
      layout: {
        config: {},
      },
    },
  },
  auth: authRoles.manager,
  routes: [
    {
      path: 'addtask/:phaseId', 
      element: <AddTask />,
    },
  ],
  
};

export default AddTaskConfig;
