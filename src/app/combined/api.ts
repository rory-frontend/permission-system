import { NextRequest, NextResponse } from 'next/server';
import { canAccess, User, Resource } from '@/src/lib/combined';

// Define users in the system with RBAC + ABAC attributes
const users: User[] = [
  { name: 'Alice', role: 'Editor', department: 'Engineering', level: 3 },
  { name: 'Bob', role: 'Viewer', department: 'Marketing', level: 2 },
  { name: 'Charlie', role: 'Admin', department: 'Engineering', level: 5 },
];

// Define resources in the system
const resources: Resource[] = [
  { owner: 'Alice', department: 'Engineering' },
  { owner: 'Bob', department: 'Marketing' },
  { owner: 'Charlie', department: 'Engineering' },
];

// GET API endpoint to return resources accessible by a user for a given action
export async function GET(req: NextRequest) {
  // Get user name from query string (default: 'Alice')
  const userName = req.nextUrl.searchParams.get('user') || 'Alice';
  // Get action from query string (default: 'read')
  const action = req.nextUrl.searchParams.get('action') || 'read';

  // Find the user object from list
  const user = users.find((u) => u.name === userName)!;

  // Filter resources the user can access based on RBAC + ABAC hybrid logic
  const accessible = resources.filter((res) => canAccess(user, action, res));

  // Return JSON response with user, action, and accessible resources
  return NextResponse.json({ user: user.name, action, accessible });
}
