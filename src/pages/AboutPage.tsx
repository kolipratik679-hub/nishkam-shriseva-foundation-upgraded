import { Eye, Target, Heart, Users, Shield, BookOpen } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import aboutHero from '@/assets/about-hero.jpg';

const AboutPage = () => {
  const values = [
    { icon: Heart, title: 'Compassion', desc: 'Every initiative is rooted in genuine care for people and communities.' },
    { icon: Shield, title: 'Integrity', desc: 'Transparent operations with complete accountability to stakeholders.' },
    { icon: Users, title: 'Inclusivity', desc: 'Ensuring no community is left behind in the journey toward progress.' },
    { icon: BookOpen, title: 'Innovation', desc: 'Research-driven approaches to solve complex social challenges.' },
  ];

  return (
    <Layout>
      <PageHero title="About Us" subtitle="Learn about our journey, vision, and the values that drive us." bgImage={aboutHero} />

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <SectionHeading title="Our Story" />
          <div className="prose prose-lg text-muted-foreground space-y-4">
            <p>Nishkam Shriseva Research Foundation is a Section 8 Non-Profit Company registered under the Companies Act, 2013. Founded with the vision of creating sustainable impact in rural India, we work at the intersection of research, innovation, and community development.</p>
            <p>Based in Satara, Maharashtra, our foundation focuses on empowering underserved communities through education, healthcare, sustainable agriculture, and women empowerment programs. We believe in data-driven, research-backed approaches to social development.</p>
            <p>Our team of dedicated professionals and volunteers work tirelessly to design and implement programs that create lasting change. We partner with corporates, government bodies, and international organizations to scale our impact.</p>
          </div>
        </div>
      </section>

      <section className="section-padding surface-warm">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-xl p-8 shadow-md border border-border">
            <Eye size={40} className="text-primary mb-4" />
            <h3 className="font-display text-2xl font-bold mb-3 text-foreground">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              A world where every community thrives through equitable access to education, healthcare, and sustainable development — driven by innovation and compassion.
            </p>
          </div>
          <div className="bg-card rounded-xl p-8 shadow-md border border-border">
            <Target size={40} className="text-accent mb-4" />
            <h3 className="font-display text-2xl font-bold mb-3 text-foreground">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To conduct research and implement community development programs that empower rural India through education, healthcare, sustainable agriculture, and women empowerment.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Our Core Values" subtitle="The principles that guide every decision we make." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-card rounded-xl p-6 shadow-sm card-hover border border-border text-center">
                <v.icon size={36} className="text-accent mx-auto mb-4" />
                <h3 className="font-display text-lg font-bold mb-2 text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding surface-green">
        <div className="container-custom text-center">
          <SectionHeading title="Our Team" subtitle="Meet the dedicated individuals behind our mission." />
          <p className="text-muted-foreground">Team profiles coming soon. Stay tuned!</p>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
