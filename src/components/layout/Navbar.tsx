import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from '@/assets/logo.png';

interface NavItem {
  path: string;
  label: string;
  children?: { path: string; label: string }[];
}

const navLinks: NavItem[] = [
  { path: '/', label: 'Home' },
  {
    path: '/about',
    label: 'About',
    children: [
      { path: '/about', label: 'About Us' },
      { path: '/vision-mission', label: 'Vision & Mission' },
    ],
  },
  {
    path: '/programs',
    label: 'Programs',
    children: [
      { path: '/programs', label: 'All Programs' },
      { path: '/programs#environment', label: 'Environment & Ecosystem' },
      { path: '/programs#water', label: 'Water Conservation' },
      { path: '/programs#women', label: 'Women Empowerment' },
      { path: '/programs#skills', label: 'Skill Development' },
      { path: '/programs#agriculture', label: 'Sustainable Agriculture' },
    ],
  },
  { path: '/csr-partnership', label: 'CSR / Partnership' },
  {
    path: '/projects',
    label: 'Projects',
    children: [
      { path: '/projects', label: 'Projects' },
      { path: '/gallery', label: 'Gallery' },
      { path: '/blog', label: 'Blog / Updates' },
    ],
  },
  { path: '/donate', label: 'Donate' },
  { path: '/contact', label: 'Contact' },
];

const DesktopDropdown = ({ item, isActive }: { item: NavItem; isActive: boolean }) => {
  const [open, setOpen] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();

  const handleEnter = () => {
    clearTimeout(timeout.current);
    setOpen(true);
  };
  const handleLeave = () => {
    timeout.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        to={item.path}
        className={`inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isActive ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
        }`}
      >
        {item.label}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </Link>
      <div
        className={`absolute left-0 top-full pt-1 z-50 transition-all duration-200 ${
          open ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1 pointer-events-none'
        }`}
      >
        <div className="min-w-[200px] rounded-md border border-border bg-popover shadow-lg py-1">
          {item.children!.map((child) => (
            <Link
              key={child.path}
              to={child.path}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2.5 text-sm transition-colors ${
                location.pathname === child.path
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const MobileAccordion = ({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="border-b border-border">
      <div className="flex items-center">
        <Link
          to={item.path}
          onClick={onNavigate}
          className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
            location.pathname === item.path ? 'bg-primary text-primary-foreground' : 'text-foreground'
          }`}
        >
          {item.label}
        </Link>
        {item.children && (
          <button
            onClick={() => setOpen(!open)}
            className="px-4 py-3 text-foreground hover:bg-muted"
            aria-label={`Toggle ${item.label} submenu`}
          >
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>
      {item.children && open && (
        <div className="bg-muted/50">
          {item.children.map((child) => (
            <Link
              key={child.path}
              to={child.path}
              onClick={onNavigate}
              className={`block pl-10 pr-6 py-2.5 text-sm transition-colors ${
                location.pathname === child.path
                  ? 'text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isLinkActive = (item: NavItem) => {
    if (location.pathname === item.path) return true;
    return item.children?.some((c) => location.pathname === c.path) ?? false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border">
      <div className="container-custom flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Nishkam Shriseva Research Foundation" className="h-12 w-12 rounded-full" />
          <div className="hidden sm:block">
            <span className="text-sm font-bold font-display text-primary leading-tight">
              Nishkam Shriseva
            </span>
            <p className="text-xs text-muted-foreground">Research Foundation</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((item) =>
            item.children ? (
              <DesktopDropdown key={item.path} item={item} isActive={isLinkActive(item)} />
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-md text-foreground hover:bg-muted"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border max-h-[70vh] overflow-y-auto">
          {navLinks.map((item) =>
            item.children ? (
              <MobileAccordion key={item.path} item={item} onNavigate={() => setIsOpen(false)} />
            ) : (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-6 py-3 text-sm font-medium border-b border-border transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
