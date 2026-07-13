import i18next from 'i18next';
import ar from './navigation-i18n/ar';
import en from './navigation-i18n/en';
import tr from './navigation-i18n/tr';

// Register translation bundles
i18next.addResourceBundle('en', 'navigation', en);
i18next.addResourceBundle('tr', 'navigation', tr);
i18next.addResourceBundle('ar', 'navigation', ar);

const user = JSON.parse(localStorage.getItem('user') || '{}');
const managerId = user?.user?.id;

// Combined navigation configuration
const navigationConfig = [
  {
    id: 'employee-management',
    title: 'Employees',
    type: 'item',
    icon: 'heroicons-outline:users', // 👥 Ressources humaines
    url: 'employee-list',
  },
  {
    id: 'leave-section',
    title: 'Leave Requests',
    type: 'item',
    icon: 'heroicons-outline:calendar', // 📅 Congés / Absences
    url: 'LeaveRequestEmployeeList',
  },
  {
    id: 'imputation-management',
    title: 'Timesheet',
    type: 'item',
    icon: 'heroicons-outline:clock', // 🕒 Suivi du temps
    url: 'timesheet',
  },
  {
    id: 'project-management',
    title: 'Projects',
    type: 'item',
    icon: 'heroicons-outline:briefcase', // 💼 Projets professionnels
    url: 'projectlist',
  },
  {
  id: 'questionnaire',
  title: 'Questionnaire',
  type: 'item',
  icon: 'heroicons-outline:clipboard-check', // 📝 Questionnaire icon
  url: 'surveys',
},
{
  id: 'Discussion',
  title: 'Discussion Analyses',
  type: 'item',
  icon: 'heroicons-outline:chat-alt-2', 
  url: 'prediction-results',
},

  // Legal Settings
  {
    id: 'Legal settings',
    title: 'Legal Settings',
    type: 'collapse',
    icon: 'heroicons-outline:scale', // ⚖️ Paramètres juridiques
    children: [
      {
        id: 'contracts',
        title: 'Contracts',
        type: 'item',
        icon: 'heroicons-outline:document-text', // ✅ Contrats validés
        url: 'ContractTypeList',
      },
      {
        id: 'insurance',
        title: 'Insurances',
        type: 'item',
        icon: 'heroicons-outline:shield-check', // 🛡️ Assurances
        url: 'insurrance-list',
      },
    ],
  },

  // Others
  {
    id: 'others',
    title: 'Others',
    type: 'collapse',
    icon: 'heroicons-outline:ellipsis-horizontal-circle', // ⭕ Regroupement divers
    children: [
      {
        id: 'clients',
        title: 'Clients',
        type: 'item',
        icon: 'heroicons-outline:user-circle', // 👤 Relation client
        url: 'clients',
      },
      {
        id: 'departments',
        title: 'Departments',
        type: 'item',
        icon: 'heroicons-outline:view-grid', // 🏛️ Structures internes
        url: 'DepartmentList',
      },
    ],
  },
];

export default navigationConfig;