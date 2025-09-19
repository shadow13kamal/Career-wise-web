'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Compass, User as UserIcon, Settings, LogOut } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/skills', label: 'Assessments' },
];

export function Header() {
  const pathname = usePathname();
  const { user, profile } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/');
  };
  
  const getInitials = (name?: string | null) => {
    if (!name) return 'A';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  };
  
  const userName = profile?.fullName || profile?.favoriteSubject || (user?.isAnonymous ? 'Guest' : user?.email?.split('@')[0]) || 'User';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold text-foreground">
           <Compass className="h-6 w-6 text-primary" />
          <span>CareerWise</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-muted-foreground font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'transition-colors hover:text-foreground',
                pathname.startsWith(item.href) && item.href !== '/dashboard' ? 'text-foreground font-semibold' : pathname === item.href ? 'text-foreground font-semibold' : ''
              )}
            >
              {item.label}
            </Link>
          ))}
        </div >
        <div className="flex items-center gap-4">
            {user ? (
                 <DropdownMenu>
                 <DropdownMenuTrigger asChild>
                   <Avatar className="h-9 w-9 cursor-pointer">
                       <AvatarImage src={!user.isAnonymous ? `https://i.pravatar.cc/150?u=${user?.uid}` : ''} alt={userName} />
                       <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
                           {getInitials(profile?.fullName || user?.email)}
                       </AvatarFallback>
                   </Avatar>
                 </DropdownMenuTrigger>
                 <DropdownMenuContent align="end" className="w-56">
                   <DropdownMenuLabel>Hi, {userName}!</DropdownMenuLabel>
                   <DropdownMenuSeparator />
                   <DropdownMenuItem onClick={() => router.push('/profile')}>
                     <UserIcon className="mr-2 h-4 w-4" />
                     <span>Profile</span>
                   </DropdownMenuItem>
                   <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                   </DropdownMenuItem>
                   <DropdownMenuSeparator />
                   <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                   </DropdownMenuItem>
                 </DropdownMenuContent>
               </DropdownMenu>
            ) : (
              <Button onClick={() => router.push('/login')}>Get Started</Button>
            )}
        </div>
      </nav>
    </header>
  );
}
