export interface UserABAC {
  name: string;
  department: string;
  level: number; // 1 = low, 5 = admin
}

export interface Resource {
  owner: string;
  department: string;
}

export function canABAC(user: UserABAC, action: string, resource?: Resource): boolean {
  if (user.level >= 5) return true; // Admin full access
  if (action === 'read' && resource?.department === user.department) return true;
  if (action === 'update' && resource?.owner === user.name) return true;
  return false;
}
