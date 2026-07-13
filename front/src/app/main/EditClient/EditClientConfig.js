import EditClientPage from './EditClientPage';
import authRoles from '../../auth/authRoles';

const EditClientConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.staff,
  routes: [
    {
      path: 'clients/edit/:id',
      element: <EditClientPage />,
    },
  ],
};

export default EditClientConfig;
