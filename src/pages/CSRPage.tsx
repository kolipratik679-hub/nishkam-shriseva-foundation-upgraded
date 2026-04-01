import { useState } from 'react';
import { CheckCircle, ArrowRight, Target, Shield, TrendingUp, Users, Loader2 } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import csrHero from '@/assets/csr-hero.jpg';

const sdgGoals = [
  'No Poverty', 'Quality Education', 'Gender Equality', 'Clean Water & Sanitation',
  'Decent Work & Economic Growth', 'Sustainable Cities', 'Life on Land', 'Partnerships for the Goals',
];

const benefits = [
  { icon: Shield, title: 'Section 8 Compliance', desc: 'All donations qualify for tax benefits under applicable sections.' },
  { icon: Target, title: 'Measurable Impact', desc: 'Data-driven reporting with clear KPIs and impact metrics.' },
  { icon: TrendingUp, title: 'Transparent Reporting', desc: 'Regular progress reports with financial and social audit trails.' },
  { icon: Users, title: 'End-to-End Management', desc: 'Complete project management from planning to execution and reporting.' },
];

const CSRPage = () => {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setSubmitted(true); }, 800);
  };

  return (
    <Layout>
      <PageHero title="CSR & Corporate Partnerships" subtitle="Partner with us to create measurable social impact aligned with your CSR mandates." bgImage={csrHero} />

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <SectionHeading title="Why Partner With Us?" subtitle="We offer structured, transparent, and impactful CSR project implementation through MoU-based collaborations." />
          <p className="text-muted-foreground text-center leading-relaxed mb-8">
            Nishkam Shriseva Research Foundation provides end-to-end CSR project management. From ideation and planning to execution and impact assessment, we ensure your CSR investments create real, lasting change in communities.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-3xl mx-auto">
            {[
              { icon: Shield, text: 'Registered Section 8 Non-Profit with full statutory compliance and tax benefit eligibility' },
              { icon: Target, text: 'Measurable, data-driven outcomes with clear KPIs, field reports, and impact documentation' },
              { icon: TrendingUp, text: 'Complete project transparency through regular financial and social audit trails' },
              { icon: Users, text: 'Deep community trust built over years of on-ground presence in rural Maharashtra' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-card border border-border rounded-xl p-4 shadow-sm">
                <item.icon size={18} className="text-secondary shrink-0 mt-0.5" />
                <p className="text-sm text-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
              <Shield size={14} /> Registered Section 8 Non-Profit
            </span>
            <span className="inline-flex items-center gap-1.5 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold">
              <TrendingUp size={14} /> Transparent & Impact-Driven
            </span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Our Approach" subtitle="A simple 3-step process to create lasting impact together." />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Connect', desc: 'Reach out to us with your CSR goals and requirements. We will understand your vision and priorities.' },
              { step: '02', title: 'Collaborate', desc: 'We design a tailored MoU-based project plan aligned with your CSR mandate and UN SDGs.' },
              { step: '03', title: 'Create Impact', desc: 'Together we execute, monitor, and report measurable outcomes with full transparency.' },
            ].map((s) => (
              <div key={s.step} className="bg-card rounded-xl p-8 shadow-sm card-hover border border-border text-center">
                <span className="text-4xl font-bold font-display text-secondary">{s.step}</span>
                <h3 className="font-display text-xl font-bold mt-3 mb-2 text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding surface-warm">
        <div className="container-custom">
          <SectionHeading title="Partnership Benefits" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-card rounded-xl p-6 shadow-sm card-hover border border-border text-center">
                <b.icon size={36} className="text-accent mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold mb-2 text-foreground">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="SDG Alignment" subtitle="Our programs contribute to multiple UN Sustainable Development Goals." />
          <div className="flex flex-wrap justify-center gap-3">
            {sdgGoals.map((g) => (
              <span key={g} className="inline-flex items-center gap-1.5 bg-muted px-4 py-2 rounded-full text-sm font-medium text-foreground">
                <CheckCircle size={14} className="text-secondary" /> {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding surface-green">
        <div className="container-custom max-w-2xl">
          <SectionHeading title="Become a CSR Partner" subtitle="Fill out the form below and we'll get back to you within 24 hours." />
          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle size={48} className="text-secondary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground">Thank You!</h3>
              <p className="text-muted-foreground mt-2">Our team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input required type="text" placeholder="Your Name" maxLength={100} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input required type="text" placeholder="Company Name" maxLength={200} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input required type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                <input required type="tel" placeholder="Phone" maxLength={15} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <textarea required placeholder="Tell us about your CSR goals..." rows={4} maxLength={1000} className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center">
                {isLoading ? <><Loader2 size={18} className="animate-spin" /> Submitting...</> : <>Submit Partnership Inquiry <ArrowRight size={18} /></>}
              </button>
              <p className="text-xs text-muted-foreground text-center">🔒 Your information is secure and will not be shared.</p>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CSRPage;
