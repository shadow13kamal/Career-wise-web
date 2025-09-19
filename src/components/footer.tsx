import Link from 'next/link';

const footerLinks = [
  { href: '#', label: 'About Us' },
  { href: '#', label: 'Contact' },
  { href: '#', label: 'Privacy Policy' },
  { href: '#', label: 'Terms of Service' },
];

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/dashboard" className="flex items-center gap-2 text-2xl font-bold text-gray-800 mb-4">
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
          <div className="flex flex-wrap justify-center gap-6 mb-6 text-gray-500">
            {footerLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-gray-400">© 2024 Career Compass. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
