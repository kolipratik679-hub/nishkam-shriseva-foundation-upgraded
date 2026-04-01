import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Eye, Target, Users, BookOpen, Droplets, Heart, ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import SectionHeading from '@/components/shared/SectionHeading';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import heroBg from '@/assets/hero-bg.jpg';
import program1 from '@/assets/program-1.jpg';
import program2 from '@/assets/program-2.jpg';
import program3 from '@/assets/program-3.jpg';

const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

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

const HomePage = () => {
  const trustItems = [
    { icon: Shield, text: 'Registered Section 8 Non-Profit' },
    { icon: Eye, text: 'Aligned with UN SDGs' },
    { icon: CheckCircle, text: 'Transparent & Impact-Driven' },
    { icon: BookOpen, text: 'Research Based' },
  ];

  const objectives = [
    { icon: Users, title: 'Community Development', desc: 'Empowering rural communities with sustainable solutions and skill development.' },
    { icon: BookOpen, title: 'Education & Research', desc: 'Advancing knowledge through innovative research programs and educational initiatives.' },
    { icon: Droplets, title: 'Clean Water & Sanitation', desc: 'Ensuring access to clean water and sanitation for underserved communities.' },
    { icon: Heart, title: 'Healthcare Access', desc: 'Providing healthcare services and awareness in remote rural areas.' },
    { icon: TrendingUp, title: 'Sustainable Agriculture', desc: 'Promoting modern farming techniques for better yield and sustainability.' },
    { icon: Target, title: 'Women Empowerment', desc: 'Creating opportunities for women through skill training and self-help groups.' },
  ];

  const programs = [
    { img: program1, title: 'Women Empowerment Program', desc: 'Skill development and self-help group formation for rural women.' },
    { img: program2, title: 'Sustainable Agriculture', desc: 'Research-backed farming techniques for better yield and sustainability.' },
    { img: program3, title: 'Rural Education Initiative', desc: 'Quality education access for children in underserved communities.' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-custom px-4">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.2 } } }} className="max-w-3xl">
            <motion.p variants={fadeInUp} className="text-secondary text-sm font-semibold uppercase tracking-wider mb-3">A Section 8 Non-Profit Company</motion.p>
            <motion.h1 variants={fadeInUp} className="font-display text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-4">
              Building Sustainable Communities for a <span className="text-secondary">Better Tomorrow</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-primary-foreground/80 text-lg mb-8 max-w-xl">
              Empowering rural India through research-driven programs in education, healthcare, and community development.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/csr-partnership" className="btn-secondary">Partner With Us <ArrowRight size={18} /></Link>
              <Link to="/projects" className="btn-outline-primary border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">Explore Our Work</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-muted py-6">
        <div className="container-custom px-4 flex flex-wrap justify-center gap-6 md:gap-8">
          {trustItems.map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-primary">
              <item.icon size={20} />
              <span className="text-sm font-semibold">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Who We Are" subtitle="Nishkam Shriseva Research Foundation is dedicated to creating lasting impact in underserved communities through research-driven, sustainable programs." />
          <div className="text-center">
            <Link to="/about" className="btn-primary">Learn More About Us <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding surface-warm">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-xl p-8 shadow-md card-hover border border-border">
            <Eye size={40} className="text-primary mb-4" />
            <h3 className="font-display text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              A world where every community thrives through equitable access to education, healthcare, and sustainable development — driven by innovation and compassion.
            </p>
          </div>
          <div className="bg-card rounded-xl p-8 shadow-md card-hover border border-border">
            <Target size={40} className="text-accent mb-4" />
            <h3 className="font-display text-2xl font-bold mb-3 text-foreground">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To conduct research and implement community development programs that empower rural India through education, healthcare, sustainable agriculture, and women empowerment.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <h2 className="font-display text-3xl font-bold text-center text-primary-foreground mb-12">Our Impact in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter value={5000} suffix="+" label="Lives Impacted" />
            <StatCounter value={25} suffix="+" label="Projects Completed" />
            <StatCounter value={15} suffix="+" label="Villages Reached" />
            <StatCounter value={10} suffix="+" label="CSR Partners" />
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Core Objectives" subtitle="Our strategic focus areas driving meaningful change across communities." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((obj) => (
              <div key={obj.title} className="bg-card rounded-xl p-6 shadow-sm card-hover border border-border">
                <obj.icon size={36} className="text-accent mb-4" />
                <h3 className="font-display text-lg font-bold mb-2 text-foreground">{obj.title}</h3>
                <p className="text-sm text-muted-foreground">{obj.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="section-padding surface-green">
        <div className="container-custom">
          <SectionHeading title="Featured Programs" subtitle="Our flagship initiatives making a difference on the ground." />
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((prog) => (
              <div key={prog.title} className="bg-card rounded-xl overflow-hidden shadow-md card-hover">
                <img src={prog.img} alt={prog.title} className="w-full h-48 object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold mb-2 text-foreground">{prog.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{prog.desc}</p>
                  <Link to="/programs" className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSR Preview */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <SectionHeading title="CSR & Corporate Partnerships" subtitle="Partner with us to fulfill your CSR mandates while creating real-world impact. We offer end-to-end project management, transparent reporting, and measurable outcomes." />
          <Link to="/csr-partnership" className="btn-accent">Explore CSR Partnership <ArrowRight size={18} /></Link>
        </div>
      </section>

      {/* Strong CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Join Us in Making a Difference
          </h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Whether you're a corporate partner, individual donor, or volunteer — your contribution matters.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/donate" className="btn-primary">Donate Now</Link>
            <Link to="/contact" className="btn-outline-primary border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">Get in Touch</Link>
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="section-padding surface-warm">
        <div className="container-custom text-center">
          <SectionHeading title="Get in Touch" subtitle="We'd love to hear from you. Reach out for partnerships, volunteering, or general inquiries." />
          <Link to="/contact" className="btn-primary">Contact Us <ArrowRight size={18} /></Link>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
