'use client';
import { canAccess, Resource, User } from '@/src/lib/combined';
import { useState } from 'react';

export default function HybridPage() {
  // Define users with RBAC + ABAC attributes
  const users: User[] = [
    { name: 'Alice', role: 'Editor', department: 'Engineering', level: 3 },
    { name: 'Bob', role: 'Viewer', department: 'Marketing', level: 2 },
    { name: 'Charlie', role: 'Admin', department: 'Engineering', level: 5 },
  ];

  // Track selected user (default first user)
  const [userIndex, setUserIndex] = useState(0);
  const user = users[userIndex];

  // Define resources in the system
  const resources: Resource[] = [
    { owner: 'Alice', department: 'Engineering' },
    { owner: 'Bob', department: 'Marketing' },
    { owner: 'Charlie', department: 'Engineering' },
  ];

  // Actions we want to allow (RBAC+ABAC)
  const actions = ['read', 'update', 'create', 'delete'];

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-5">
      <h1 className="text-2xl font-bold">Hybrid RBAC-ABAC Demo</h1>

      {/* Dropdown to select user */}
      <label className="flex items-center space-x-2">
        Select User:
        <select
          value={userIndex}
          onChange={(e) => setUserIndex(Number(e.target.value))}
          className="text-black p-1 rounded-md bg-white ml-2"
        >
          {users.map((u, i) => (
            <option key={i} value={i}>
              {u.name} ({u.role} / {u.department})
            </option>
          ))}
        </select>
      </label>

      {/* Display resources and action buttons */}
      <div className="flex flex-col space-y-2 w-96">
        {resources.map((res, i) => (
          <div key={i} className="flex justify-between border p-2 rounded-md">
            {/* Resource info */}
            <span>{res.owner} ({res.department})</span>

            {/* Show buttons for actions user is allowed to do */}
            <div className="flex space-x-1">
              {actions.map((action) => (
                <button
                  key={action}
                  disabled={!canAccess(user, action, res)} // disable if no access
                  className={`px-2 py-1 rounded-md text-white ${
                    canAccess(user, action, res)
                      ? action === 'read'
                        ? 'bg-blue-400'
                        : action === 'update'
                        ? 'bg-green-400'
                        : action === 'create'
                        ? 'bg-yellow-400'
                        : 'bg-red-400'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
