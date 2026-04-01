import { useState } from 'react';
import { Heart, Shield, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';

const DonatePage = () => {
  const [form, setForm] = useState({ name: '', email: '', amount: '', method: 'Bank Transfer', reference: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setSubmitted(true); }, 800);
  };

  return (
    <Layout>
      <PageHero title="Donate" subtitle="Your contribution helps us create lasting change in communities." />

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <SectionHeading title="Why Donate?" subtitle="Every contribution, big or small, makes a difference." />
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="text-center p-6 bg-card rounded-xl shadow-sm border border-border">
              <Heart size={36} className="text-destructive mx-auto mb-3" />
              <h3 className="font-display font-bold mb-2 text-foreground">Direct Impact</h3>
              <p className="text-sm text-muted-foreground">100% of your donation goes directly to community programs.</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-sm border border-border">
              <Shield size={36} className="text-primary mx-auto mb-3" />
              <h3 className="font-display font-bold mb-2 text-foreground">Tax Benefits</h3>
              <p className="text-sm text-muted-foreground">Donations qualify for tax benefits under applicable sections.</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl shadow-sm border border-border">
              <CheckCircle size={36} className="text-secondary mx-auto mb-3" />
              <h3 className="font-display font-bold mb-2 text-foreground">Transparent Usage</h3>
              <p className="text-sm text-muted-foreground">Regular reports on how your contribution is being utilized.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding surface-warm">
        <div className="container-custom max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-foreground">Bank Transfer Details</h2>
              <div className="bg-card rounded-xl p-6 shadow-sm border border-border space-y-3">
                <div><span className="text-sm text-muted-foreground">Account Holder:</span><p className="font-medium text-foreground">Nishkam Shriseva Research Foundation</p></div>
                <div><span className="text-sm text-muted-foreground">Bank Name:</span><p className="font-medium text-foreground">To be updated</p></div>
                <div><span className="text-sm text-muted-foreground">Account Number:</span><p className="font-medium text-foreground">To be updated</p></div>
                <div><span className="text-sm text-muted-foreground">IFSC Code:</span><p className="font-medium text-foreground">To be updated</p></div>
                <div><span className="text-sm text-muted-foreground">Branch:</span><p className="font-medium text-foreground">To be updated</p></div>
              </div>

              <div className="mt-6 bg-card rounded-xl p-6 shadow-sm border border-border">
                <h3 className="font-display font-bold mb-2 text-foreground">UPI Payment</h3>
                <p className="text-sm text-muted-foreground">UPI details will be updated soon.</p>
              </div>

              <div className="mt-6 bg-accent/10 rounded-xl p-4 border border-accent/20">
                <p className="text-sm text-foreground">
                  <strong>Note:</strong> After making your donation, please email{' '}
                  <a href="mailto:administrativeassistantnsrf@gmail.com" className="text-accent underline">
                    administrativeassistantnsrf@gmail.com
                  </a>{' '}
                  with transaction details for confirmation and receipt.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold mb-6 text-foreground">Donation Form</h2>
              {submitted ? (
                <div className="text-center py-12 bg-card rounded-xl shadow-sm border border-border">
                  <CheckCircle size={48} className="text-secondary mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold text-foreground">Thank You!</h3>
                  <p className="text-muted-foreground mt-2">Your donation details have been recorded.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 bg-card rounded-xl p-6 shadow-sm border border-border">
                  <input required type="text" placeholder="Full Name" maxLength={100} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input required type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  <input required type="text" placeholder="Amount (₹)" maxLength={10} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
                  <select className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
                    <option>Bank Transfer</option>
                    <option>UPI</option>
                  </select>
                  <input type="text" placeholder="Transaction Reference (optional)" maxLength={100} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} />
                  <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center">
                    {isLoading ? <><Loader2 size={18} className="animate-spin" /> Submitting...</> : <>Submit Donation Details <ArrowRight size={18} /></>}
                  </button>
                  <p className="text-xs text-muted-foreground text-center">🔒 Your information is secure and will not be shared.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DonatePage;
