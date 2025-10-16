export type Role = 'Admin' | 'Editor' | 'Viewer';

export interface UserRBAC {
  name: string;
  role: Role;
}

const permissions: Record<Role, string[]> = {
  Admin: ['create', 'read', 'update', 'delete'],
  Editor: ['create', 'read', 'update'],
  Viewer: ['read'],
};

export function canRBAC(user: UserRBAC, action: string): boolean {
  return permissions[user.role].includes(action);
}
