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

const navItems = [
  { href: '/dashboard', label: 'Home' },
  { href: '/skills', label: 'Assessments' },
  { href: '/roadmap', label: 'Dashboard' },
  { href: '#', label: 'Resources' },
];

export function Header() {
  const pathname = usePathname();
  const { user, profile } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };
  
  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email.charAt(0).toUpperCase();
  };
  
  const userName = profile?.favoriteSubject || user?.email?.split('@')[0] || 'User';

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/dashboard" className="flex items-center gap-2 text-2xl font-bold text-gray-800">
           <svg
              className="h-8 w-8 text-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                clipRule="evenodd"
                d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20ZM12.5 7V12.5L16 16L15.25 16.75L11.5 13.25V7H12.5Z"
                fillRule="evenodd"
              ></path>
            </svg>
          <span>Career Compass</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'transition-colors hover:text-primary',
                pathname === item.href ? 'text-primary font-semibold' : 'text-gray-600'
              )}
            >
              {item.label}
            </Link>
          ))}
        </div >
        <div className="flex items-center gap-4">
            <Button className="hidden md:block bg-gradient-to-r from-blue-500 to-green-400 text-white font-semibold px-6 py-2 rounded-full hover:shadow-lg transition-shadow h-auto">
                Hi, {userName}!
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-10 w-10 cursor-pointer">
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${user?.uid}`} alt={userName} />
                    <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
                        {getInitials(user?.email)}
                    </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}
