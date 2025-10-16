import { NextRequest, NextResponse } from 'next/server';

// Define types
interface UserABAC {
  name: string;
  department: string;
  level: number; // 1-5
}

interface Resource {
  owner: string;
  department: string;
}

// Example user (could be dynamic later)
const user: UserABAC = { name: 'Bob', department: 'Marketing', level: 2 };

// Example resources
const resources: Resource[] = [
  { owner: 'Alice', department: 'Engineering' },
  { owner: 'Bob', department: 'Marketing' },
];

// ABAC check function
function canABAC(user: UserABAC, action: string, resource: Resource): boolean {
  if (user.level >= 5) return true; // Admin full access
  if (action === 'read' && resource.department === user.department) return true;
  if (action === 'update' && resource.owner === user.name) return true;
  return false; // Otherwise deny
}

// GET endpoint for ABAC API
export async function GET(req: NextRequest) {
  const action = req.nextUrl.searchParams.get('action') || 'read';

  const accessible = resources.filter(res => canABAC(user, action, res));

  return NextResponse.json({ accessible });
}
