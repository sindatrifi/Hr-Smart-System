/**
 * Authorization Roles
 */
const authRoles = {
  admin: ['ADMIN'],
  staff: ['ADMIN', 'MANAGER','RH'],
  user: ['ADMIN', 'MANAGER','RH','EMPLOYEE'],
  manager: ['ADMIN', 'MANAGER'],

  rh: ['ADMIN','RH'],
  employee: ['ADMIN','EMPLOYEE'],
  onlyGuest: [],

  
  
};

export default authRoles;