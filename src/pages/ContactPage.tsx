import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';

const ContactPage = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [partnerForm, setPartnerForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);
  const [partnerLoading, setPartnerLoading] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    setTimeout(() => { setContactLoading(false); setContactSubmitted(true); }, 800);
  };

  const handlePartner = (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerLoading(true);
    setTimeout(() => { setPartnerLoading(false); setPartnerSubmitted(true); }, 800);
  };

  return (
    <Layout>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you. Reach out for any queries or partnerships." />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center card-hover">
              <MapPin size={32} className="text-primary mx-auto mb-3" />
              <h2 className="font-display font-bold mb-2 text-foreground">Address</h2>
              <p className="text-sm text-muted-foreground">At Post Sartale, Taluka Jawali, District Satara, Maharashtra - 415513</p>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center card-hover">
              <Phone size={32} className="text-primary mx-auto mb-3" />
              <h2 className="font-display font-bold mb-2 text-foreground">Phone</h2>
              <a href="tel:+917517516643" className="text-sm text-accent hover:underline">+91 75175 16643</a>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border text-center card-hover">
              <Mail size={32} className="text-primary mx-auto mb-3" />
              <h2 className="font-display font-bold mb-2 text-foreground">Email</h2>
              <a href="mailto:administrativeassistantnsrf@gmail.com" className="text-sm text-accent hover:underline break-all">administrativeassistantnsrf@gmail.com</a>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <SectionHeading title="General Inquiry" center={false} />
              {contactSubmitted ? (
                <div className="text-center py-12 bg-card rounded-xl shadow-sm border border-border">
                  <CheckCircle size={48} className="text-secondary mx-auto mb-4" />
                  <p className="font-display font-bold text-foreground">Message Sent!</p>
                </div>
              ) : (
                <form onSubmit={handleContact} className="space-y-4">
                  <input required type="text" placeholder="Your Name" maxLength={100} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={contactForm.name} onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} />
                  <input required type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} />
                  <textarea required placeholder="Your Message" rows={4} maxLength={1000} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} />
                  <button type="submit" disabled={contactLoading} className="btn-primary">
                    {contactLoading ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <>Send Message <ArrowRight size={18} /></>}
                  </button>
                  <p className="text-xs text-muted-foreground">🔒 Your information is secure and will not be shared.</p>
                </form>
              )}
            </div>

            <div>
              <SectionHeading title="Partnership Inquiry" center={false} />
              {partnerSubmitted ? (
                <div className="text-center py-12 bg-card rounded-xl shadow-sm border border-border">
                  <CheckCircle size={48} className="text-secondary mx-auto mb-4" />
                  <p className="font-display font-bold text-foreground">Inquiry Sent!</p>
                </div>
              ) : (
                <form onSubmit={handlePartner} className="space-y-4">
                  <input required type="text" placeholder="Your Name" maxLength={100} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={partnerForm.name} onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })} />
                  <input required type="text" placeholder="Company Name" maxLength={200} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={partnerForm.company} onChange={(e) => setPartnerForm({ ...partnerForm, company: e.target.value })} />
                  <input required type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={partnerForm.email} onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })} />
                  <input required type="tel" placeholder="Phone" maxLength={15} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={partnerForm.phone} onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })} />
                  <textarea required placeholder="Tell us about your partnership goals..." rows={4} maxLength={1000} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" value={partnerForm.message} onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })} />
                  <button type="submit" disabled={partnerLoading} className="btn-accent">
                    {partnerLoading ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <>Submit Inquiry <ArrowRight size={18} /></>}
                  </button>
                  <p className="text-xs text-muted-foreground">🔒 Your information is secure and will not be shared.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding surface-warm">
        <div className="container-custom">
          <SectionHeading title="Find Us" />
          <div className="rounded-xl overflow-hidden shadow-md">
            <a
              href="https://www.google.com/maps/dir//Sartale,+Jawali,+Satara,+Maharashtra+415513"
              target="_blank"
              rel="noopener noreferrer"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30551.0!2d73.85!3d17.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSartale%2C%20Jawali%2C%20Satara!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nishkam Shriseva Research Foundation Location"
              />
            </a>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Click on the map to get directions on Google Maps
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
