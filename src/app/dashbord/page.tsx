'use client';

import { useState } from 'react';
import { canRBAC, UserRBAC } from '@/src/lib/rbac';
import { canABAC, UserABAC, Resource } from '@/src/lib/abac';

export default function DashboardPage() {
  // RBAC state
  const [rbacRole, setRbacRole] = useState<'Admin' | 'Editor' | 'Viewer'>('Viewer');
  const rbacUser: UserRBAC = { name: 'Alice', role: rbacRole };

  // ABAC state
  const [abacUserIndex, setAbacUserIndex] = useState(0);
  const abacUsers: UserABAC[] = [
    { name: 'Bob', department: 'Marketing', level: 2 },
    { name: 'Charlie', department: 'Engineering', level: 3 },
    { name: 'Diana', department: 'Marketing', level: 5 },
  ];
  const abacUser = abacUsers[abacUserIndex];

  // Sample resources
  const resources: Resource[] = [
    { owner: 'Alice', department: 'Engineering' },
    { owner: 'Bob', department: 'Marketing' },
    { owner: 'Charlie', department: 'Engineering' },
    { owner: 'Diana', department: 'Marketing' },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen space-y-5 p-4">
      <h1 className="text-3xl font-bold">Dashboard: RBAC + ABAC</h1>

      {/* RBAC Section */}
      <div className="border p-4 rounded-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">RBAC User: {rbacUser.name}</h2>
        <label className="flex items-center space-x-2">
          Select RBAC Role:
          <select
            value={rbacRole}
            onChange={(e) =>
              setRbacRole(e.target.value as 'Admin' | 'Editor' | 'Viewer')
            }
            className="text-black p-1 rounded-md"
          >
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
        </label>

        <div className="flex space-x-2 mt-2">
          {canRBAC(rbacUser, 'create') && (
            <button className="px-3 py-1 bg-blue-500 text-white rounded-md">
              Create
            </button>
          )}
          {canRBAC(rbacUser, 'update') && (
            <button className="px-3 py-1 bg-green-500 text-white rounded-md">
              Update
            </button>
          )}
          {canRBAC(rbacUser, 'delete') && (
            <button className="px-3 py-1 bg-red-500 text-white rounded-md">
              Delete
            </button>
          )}
          {!canRBAC(rbacUser, 'create') &&
            !canRBAC(rbacUser, 'update') &&
            !canRBAC(rbacUser, 'delete') && (
              <span className="text-gray-500 italic">No RBAC actions</span>
            )}
        </div>
      </div>

      {/* ABAC Section */}
      <div className="border p-4 rounded-md w-full max-w-md space-y-3">
        <h2 className="text-xl font-semibold">ABAC User: {abacUser.name}</h2>
        <label className="flex items-center space-x-2">
          Select ABAC User:
          <select
            value={abacUserIndex}
            onChange={(e) => setAbacUserIndex(Number(e.target.value))}
            className="text-black p-1 rounded-md"
          >
            {abacUsers.map((user, idx) => (
              <option key={idx} value={idx}>
                {user.name} ({user.department})
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-2 mt-2">
          {resources.map((res, i) => (
            <div
              key={i}
              className="flex justify-between items-center border p-2 rounded-md"
            >
              <span>
                {res.owner} ({res.department})
              </span>
              <div className="flex space-x-1">
                {canABAC(abacUser, 'read', res) && (
                  <button className="px-2 py-1 bg-blue-400 text-white rounded-md">
                    Read
                  </button>
                )}
                {canABAC(abacUser, 'update', res) && (
                  <button className="px-2 py-1 bg-green-400 text-white rounded-md">
                    Edit
                  </button>
                )}
                {!canABAC(abacUser, 'read', res) &&
                  !canABAC(abacUser, 'update', res) && (
                    <span className="text-gray-400 italic">No access</span>
                  )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
