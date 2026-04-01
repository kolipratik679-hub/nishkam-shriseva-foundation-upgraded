import { ArrowRight, MapPin, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import heroBg from '@/assets/hero-bg.jpg';
import program1 from '@/assets/program-1.jpg';
import program2 from '@/assets/program-2.jpg';
import program3 from '@/assets/program-3.jpg';
import program4 from '@/assets/program-4.jpg';

const projects = [
  {
    img: program1,
    title: 'Women Empowerment Program',
    location: 'Satara District, Maharashtra',
    beneficiaries: '1,200+',
    year: '2024',
    desc: 'Skill development, self-help group formation, and micro-enterprise support for rural women.',
  },
  {
    img: program2,
    title: 'Sustainable Agriculture Initiative',
    location: 'Jawali Taluka, Maharashtra',
    beneficiaries: '800+',
    year: '2024',
    desc: 'Research-backed modern farming techniques, organic methods, and water conservation.',
  },
  {
    img: program3,
    title: 'Rural Education Access',
    location: 'Multiple Villages, Satara',
    beneficiaries: '2,000+',
    year: '2023–24',
    desc: 'Quality education, digital literacy, and scholarship programs for underserved children.',
  },
  {
    img: program4,
    title: 'Clean Water & Sanitation',
    location: 'Sartale & Surrounding Areas',
    beneficiaries: '1,500+',
    year: '2023',
    desc: 'Safe drinking water access, sanitation infrastructure, and hygiene awareness campaigns.',
  },
];

const StatCounter = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { ref, isVisible } = useScrollAnimation();
  const count = useCountUp(value, 2000, isVisible);
  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl md:text-5xl font-bold font-display text-secondary">{count}{suffix}</p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
};

const ProjectsPage = () => (
  <Layout>
    <PageHero
      title="Projects & Impact"
      subtitle="Real stories of change from the communities we serve."
      bgImage={heroBg}
    />

    <section className="section-padding bg-primary">
      <div className="container-custom">
        <h2 className="font-display text-3xl font-bold text-center text-primary-foreground mb-12">
          Our Impact So Far
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter value={5000} suffix="+" label="Lives Impacted" />
          <StatCounter value={25} suffix="+" label="Projects Completed" />
          <StatCounter value={15} suffix="+" label="Villages Reached" />
          <StatCounter value={10} suffix="+" label="CSR Partners" />
        </div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="Our Projects"
          subtitle="Each project is designed for measurable, sustainable impact."
        />
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="bg-card rounded-xl overflow-hidden shadow-md card-hover border border-border">
              <img src={p.img} alt={p.title} className="w-full h-56 object-cover" loading="lazy" />
              <div className="p-6">
                <h3 className="font-display text-xl font-bold mb-2 text-foreground">{p.title}</h3>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                  <span className="inline-flex items-center gap-1"><MapPin size={12} /> {p.location}</span>
                  <span className="inline-flex items-center gap-1"><Users size={12} /> {p.beneficiaries} beneficiaries</span>
                  <span className="inline-flex items-center gap-1"><Calendar size={12} /> {p.year}</span>
                </div>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding surface-green">
      <div className="container-custom text-center">
        <SectionHeading
          title="Partner With Us"
          subtitle="Help us scale our impact. Your CSR investment creates real, measurable change."
        />
        <Link to="/csr-partnership" className="btn-accent">
          Explore CSR Partnership <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  </Layout>
);

export default ProjectsPage;
