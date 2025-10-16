export type Role = 'Admin' | 'Editor' | 'Viewer';

export interface User {
  name: string;
  role: Role;
  department: string;
  level: number; // 1 = low, 5 = admin
}

export interface Resource {
  owner: string;
  department: string;
}

const rolePermissions: Record<Role, string[]> = {
  Admin: ['create', 'read', 'update', 'delete'],
  Editor: ['create', 'read', 'update'],
  Viewer: ['read'],
};

/**
 * Hybrid RBAC + ABAC check
 */
export function canAccess(user: User, action: string, resource?: Resource): boolean {
  // 1️⃣ Check RBAC first
  if (!rolePermissions[user.role].includes(action)) {
    return false;
  }

  // 2️⃣ Check ABAC if resource exists
  if (resource) {
    // Admin level 5 can access everything
    if (user.level >= 5) return true;

    // Read access allowed if same department
    if (action === 'read' && resource.department === user.department) return true;

    // Update allowed if owner
    if (action === 'update' && resource.owner === user.name) return true;

    // Otherwise deny
    return false;
  }

  // If no resource, RBAC alone is enough
  return true;
}
