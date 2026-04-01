import { Eye, Target, Heart, Shield, Users, Lightbulb, HandHeart, TreePine } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import heroBg from '@/assets/about-hero.jpg';

const coreValues = [
  { icon: Heart, title: 'Compassion', desc: 'Serving communities with empathy and selfless dedication.' },
  { icon: Shield, title: 'Integrity', desc: 'Maintaining complete transparency in all our operations.' },
  { icon: Users, title: 'Inclusivity', desc: 'Ensuring equal opportunities for all, regardless of background.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Applying research-backed solutions to community challenges.' },
  { icon: HandHeart, title: 'Sustainability', desc: 'Creating long-term impact through sustainable practices.' },
  { icon: TreePine, title: 'Accountability', desc: 'Measurable outcomes and responsible use of every resource.' },
];

const VisionMissionPage = () => (
  <Layout>
    <PageHero
      title="Vision & Mission"
      subtitle="Guided by purpose, driven by impact."
      bgImage={heroBg}
    />

    <section className="section-padding">
      <div className="container-custom grid md:grid-cols-2 gap-8 max-w-5xl">
        <div className="bg-card rounded-xl p-8 shadow-md card-hover border border-border">
          <Eye size={40} className="text-primary mb-4" />
          <h2 className="font-display text-2xl font-bold mb-4 text-foreground">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed">
            A world where every community thrives through equitable access to education, healthcare,
            and sustainable development — driven by innovation, compassion, and research.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            We envision empowered rural communities that are self-sufficient, resilient,
            and actively contributing to India's growth story.
          </p>
        </div>
        <div className="bg-card rounded-xl p-8 shadow-md card-hover border border-border">
          <Target size={40} className="text-accent mb-4" />
          <h2 className="font-display text-2xl font-bold mb-4 text-foreground">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To conduct impactful research and implement community development programs that
            empower rural India through education, healthcare, sustainable agriculture,
            and women empowerment.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            We bridge the gap between research and real-world impact by collaborating
            with corporates, governments, and communities.
          </p>
        </div>
      </div>
    </section>

    <section className="section-padding surface-warm">
      <div className="container-custom">
        <SectionHeading
          title="Our Core Values"
          subtitle="The principles that guide every initiative we undertake."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((v) => (
            <div key={v.title} className="bg-card rounded-xl p-6 shadow-sm card-hover border border-border text-center">
              <v.icon size={36} className="text-accent mx-auto mb-4" />
              <h3 className="font-display text-lg font-bold mb-2 text-foreground">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-primary">
      <div className="container-custom text-center max-w-3xl">
        <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
          Your Contribution Creates Measurable Impact
        </h2>
        <p className="text-primary-foreground/80 text-lg leading-relaxed">
          Every partnership and donation is tracked, reported, and directed towards
          creating lasting change in the communities we serve. Transparency is not
          just a value — it's our promise.
        </p>
      </div>
    </section>
  </Layout>
);

export default VisionMissionPage;
