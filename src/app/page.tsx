'use client';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8 font-sans">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">Access Control Demo Project</h1>
      <p className="text-lg mb-4 text-gray-600">Choose a module to test:</p>

      <ul className="space-y-3">
        <li>
          <Link href="/rbac" className="text-blue-600 hover:text-blue-800 underline font-medium">
            RBAC Only
          </Link>
        </li>
        <li>
          <Link href="/abac" className="text-green-600 hover:text-green-800 underline font-medium">
            ABAC Only
          </Link>
        </li>
        <li>
          <Link href="/combined" className="text-purple-600 hover:text-purple-800 underline font-medium">
            Combined RBAC + ABAC
          </Link>
        </li>
      </ul>
    </div>
  );
}
