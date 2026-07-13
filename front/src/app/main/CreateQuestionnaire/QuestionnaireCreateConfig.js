import CreateQuestionnairePage from './CreateQuestionnairePage';
import authRoles from '../../auth/authRoles';

const QuestionnaireCreateConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.rh,
  routes: [
    {
      path: 'create-questionnaire',
      element: <CreateQuestionnairePage />,
    },
  ],
};

export default QuestionnaireCreateConfig;
