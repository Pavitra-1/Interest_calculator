
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRightLeft,
  LayoutDashboard,
  Wallet,
  Users,
  HomeIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from './ui/sidebar';

const links = [
  { href: '/dashboard', label: 'Home', icon: HomeIcon },
  { href: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
  { href: '/accounts', label: 'Accounts', icon: Wallet },
  { href: '/reports', label: 'Reports', icon: Users },
  { href: '/portfolio', label: 'Portfolio', icon: LayoutDashboard },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(link.href)}
            className="w-full"
          >
            <Link href={link.href}>
              <link.icon className="h-5 w-5" />
              <span className="text-base">{link.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
