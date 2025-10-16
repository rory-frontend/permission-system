'use client';

import { Role } from '@/src/lib/combined';
import { canRBAC, UserRBAC } from '@/src/lib/rbac';
import { useState } from 'react';

export default function RbacPage() {
    // Track selected role
    const [role, setRole] = useState<Role>('Viewer');

    // Map selected role to user object
    const user: UserRBAC = { name: 'Alice', role };

    // Actions we want to test
    const actions = ['create', 'read', 'update', 'delete'];

    return (
        <div className="flex flex-col items-center justify-center h-screen space-y-5">
            <h1 className="text-2xl font-bold">RBAC Only</h1>

            {/* Dropdown to select role */}
            <label className="flex items-center space-x-2">
                Select role:
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as 'Admin' | 'Editor' | 'Viewer')}
                    className="text-black p-1 rounded-md bg-white ml-2"
                >
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                    <option value="Viewer">Viewer</option>
                </select>
            </label>

            {/* Action buttons */}
            <div className="flex space-x-3">
                {actions.map((action) => (
                    <button
                        key={action}
                        disabled={!canRBAC(user, action)} // Disable if user role can't perform action
                        className={`px-3 py-1 rounded-md ${
                            canRBAC(user, action)
                                ? 'bg-blue-500 text-white hover:bg-blue-600'
                                : 'bg-gray-300 text-gray-700 cursor-not-allowed'
                        }`}
                    >
                        {action}
                    </button>
                ))}
            </div>
        </div>
    );
}
