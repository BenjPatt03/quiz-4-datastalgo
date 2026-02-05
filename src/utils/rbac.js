import { roles } from '../mock/users';

export function isAdminRole(role) {
  return role === roles.admin;
}

export function projectIsAssignedToUser(project, user) {
  if (!project || !user) return false;
  const assigned = Array.isArray(project.assigned_to) ? project.assigned_to : [];

  // Support either userId assignment or role assignment (future-proof)
  return assigned.includes(user.id) || assigned.includes(user.role);
}

export function canViewProject({ role, project, user }) {
  if (isAdminRole(role)) return true;
  return projectIsAssignedToUser(project, user);
}
