import Link from 'next/link';
import { Compass } from 'lucide-react';

const footerLinks = [
  { href: '#features', label: 'Features' },
  { href: '#', label: 'About Us' },
  { href: '#', label: 'Contact' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
];

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground mb-4">
             <Compass className="h-6 w-6 text-primary" />
            <span>CareerWise</span>
          </Link>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6 text-muted-foreground">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} CareerWise Navigator. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}