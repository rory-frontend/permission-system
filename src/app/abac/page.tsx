'use client';

import { useState } from 'react';
import { canABAC, UserABAC, Resource } from '@/src/lib/abac';

// Sample resources in the system
const resources: Resource[] = [
  { owner: 'Alice', department: 'Engineering' },
  { owner: 'Bob', department: 'Marketing' },
  { owner: 'Charlie', department: 'Marketing' },
];

// Define available roles
const roles: RoleType[] = ['Admin', 'Editor', 'Viewer'];

// Type for role
type RoleType = 'Admin' | 'Editor' | 'Viewer';
// Type for user names
type UserNameType = 'Alice' | 'Bob' | 'Charlie';

export default function AbacPage() {
  // Selected user state
  const [userName, setUserName] = useState<UserNameType>('Bob');
  // Selected role state
  const [role, setRole] = useState<RoleType>('Viewer');

  // Map selected user and role to ABAC attributes
  const user: UserABAC = {
    name: userName,
    department: userName === 'Alice' ? 'Engineering' : 'Marketing',
    // Map role to level: Admin=5, Editor=3, Viewer=1
    level: role === 'Admin' ? 5 : role === 'Editor' ? 3 : 1,
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-5 p-4">
      <h1 className="text-2xl font-bold">ABAC Only with Role</h1>

      {/* Dropdown to select user */}
      <label className="flex items-center space-x-2">
        Select user:
        <select
          value={userName}
          onChange={(e) => setUserName(e.target.value as UserNameType)}
          className="text-black p-1 rounded-md bg-white"
        >
          <option value="Alice">Alice</option>
          <option value="Bob">Bob</option>
          <option value="Charlie">Charlie</option>
        </select>
      </label>

      {/* Dropdown to select role */}
      <label className="flex items-center space-x-2">
        Select role:
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as RoleType)}
          className="text-black p-1 rounded-md bg-white"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>

      {/* Display resources and action buttons based on ABAC */}
      <div className="flex flex-col space-y-2 w-full max-w-md">
        {resources.map((res, i) => (
          <div key={i} className="flex items-center justify-between border p-2 rounded-md">
            <span>
              {res.owner} ({res.department})
            </span>
            <div className="flex space-x-2">
              {/* Show Read button only if user has ABAC read access */}
              {canABAC(user, 'read', res) && (
                <button className="bg-blue-500 text-white px-2 py-1 rounded-md hover:bg-blue-600">
                  Read
                </button>
              )}
              {/* Show Edit button only if user has ABAC update access */}
              {canABAC(user, 'update', res) && (
                <button className="bg-green-500 text-white px-2 py-1 rounded-md hover:bg-green-600">
                  Edit
                </button>
              )}
              {/* If no access */}
              {!canABAC(user, 'read', res) && !canABAC(user, 'update', res) && (
                <span className="text-gray-400 italic">No access</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
