export const campusRoles = [
  'super_admin',
  'school_admin',
  'principal',
  'teacher',
  'accountant',
  'parent',
  'student',
] as const;

export type CampusRole = (typeof campusRoles)[number];

export const roleHomePath: Record<CampusRole, string> = {
  super_admin: '/super-admin',
  school_admin: '/school-admin-dashboard',
  principal: '/school-admin-dashboard',
  teacher: '/school-admin-dashboard',
  accountant: '/school-admin-dashboard',
  parent: '/school-admin-dashboard',
  student: '/school-admin-dashboard',
};

export function isCampusRole(value: string | null | undefined): value is CampusRole {
  return campusRoles.includes(value as CampusRole);
}
