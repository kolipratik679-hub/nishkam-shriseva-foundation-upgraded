import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '@/assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="NSRF" className="h-12 w-12 rounded-full" />
              <div>
                <h3 className="font-display font-bold text-lg">Nishkam Shriseva</h3>
                <p className="text-sm opacity-80">Research Foundation</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              A Section 8 Non-Profit Company empowering communities through sustainable innovation & research.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { path: '/about', label: 'About Us' },
                { path: '/vision-mission', label: 'Vision & Mission' },
                { path: '/programs', label: 'Programs' },
                { path: '/projects', label: 'Projects' },
                { path: '/csr-partnership', label: 'CSR Partnership' },
                { path: '/donate', label: 'Donate' },
                { path: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                At Post Sartale, Taluka Jawali, District Satara, Maharashtra - 415513
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                +91 75175 16643
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                administrativeassistantnsrf@gmail.com
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Section 8 Company</li>
              <li>CIN: (Available on request)</li>
              <li>Registered under Companies Act, 2013</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm opacity-60">
          <p className="mb-1">A registered non-profit working towards sustainable development — empowering communities through innovation & research.</p>
          <p>© {new Date().getFullYear()} Nishkam Shriseva Research Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
