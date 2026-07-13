
import SurveyListPage from './SurveyListPage';
import authRoles from '../../auth/authRoles';

const SurveyListConfig = {
  settings: {
    layout: {
      config: {
     
      }
    }
  },
  auth: authRoles.user, 
  routes: [
    {
      path: 'surveys',
      element: <SurveyListPage />
    }
  ]
};

export default SurveyListConfig;
