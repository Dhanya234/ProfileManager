'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  
  const pages = [
    { href: '/', label: 'Create Profile' },
    { href: '/review', label: 'Review Profile' },
    { href: '/final', label: 'Final Profile' }
  ];

  return (
    <nav className="flex gap-4 mb-8">
      {pages.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`px-4 py-2 rounded ${
            pathname === href
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}