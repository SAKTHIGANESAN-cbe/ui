'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils';
import { Icons } from '@/components/Icons';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Icons.dashboard },
  { href: '/schemes', label: 'Schemes', icon: Icons.schemes },
  { href: '/analytics', label: 'Analytics', icon: Icons.analytics },
  { href: '/chatbot', label: 'AI Assistant', icon: Icons.chatbot },
];

const bottomNavItems = [
  { href: '/profile', label: 'Profile', icon: Icons.profile },
  { href: '/settings', label: 'Settings', icon: Icons.settings },
  { href: '/logout', label: 'Logout', icon: Icons.logout },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  const renderNavItem = (item: typeof navItems[0]) => {
    const isActive = pathname === item.href;
    return (
      <Link href={item.href} key={item.href}>
        <span className={cn(isActive ? 'nav-item-active' : 'nav-item')}>
          <item.icon className="h-5 w-5" />
          {item.label}
        </span>
      </Link>
    );
  };

  return (
    <nav className={cn('sidebar flex flex-col', className)}>
      <div className="flex items-center gap-2 px-3 py-4 border-b border-border">
        <Icons.logo className="h-8 w-8 text-primary" />
        <h1 className="text-xl font-bold text-foreground">GramSeva</h1>
      </div>
      <div className="flex-1 py-4">
        <ul className="space-y-1">
          {navItems.map(renderNavItem)}
        </ul>
      </div>
      <div className="py-4 border-t border-border">
        <ul className="space-y-1">
          {bottomNavItems.map(renderNavItem)}
        </ul>
      </div>
    </nav>
  );
}