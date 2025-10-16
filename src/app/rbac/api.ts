import { NextRequest, NextResponse } from 'next/server';

// Hardcoded user for demo
const user = { name: 'Alice', role: 'Editor' };

// Define role-based permissions
const permissions: Record<string, string[]> = {
  Admin: ['create', 'read', 'update', 'delete'], // Admin can do everything
  Editor: ['create', 'read', 'update'],          // Editor can't delete
  Viewer: ['read'],                              // Viewer can only read
};

// GET endpoint to check if user can perform a given action
export async function GET(req: NextRequest) {
  // Get action from query string, default to 'read'
  const action = req.nextUrl.searchParams.get('action') || 'read';

  // Check if the user's role includes this action
  const allowed = permissions[user.role]?.includes(action);

  if (!allowed) {
    // If not allowed, return 403 error
    return NextResponse.json({ error: 'Access denied' }, { status: 403 });
  }

  // If allowed, return success message
  return NextResponse.json({ message: `RBAC: ${action} allowed for ${user.role}` });
}
