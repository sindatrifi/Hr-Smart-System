import MessageAnalyse from './MessageAnalyse';
import authRoles from '../../auth/authRoles';

const MessageAnalyseConfig = {
  settings: {
    settings: {
      layout: {
        config: {},
      },
    },
  },
  auth: authRoles.rh,
  routes: [
    {
      path: 'MessageAnalyse/:questionnaireId',
      element: <MessageAnalyse />,
    },
  ],
};

export default MessageAnalyseConfig;
