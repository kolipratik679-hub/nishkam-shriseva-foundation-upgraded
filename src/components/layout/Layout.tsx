import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingContact from './FloatingContact';
import LeadPopup from './LeadPopup';
import ScrollProgress from './ScrollProgress';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
      <FloatingContact />
      <LeadPopup />
    </>
  );
};

export default Layout;
