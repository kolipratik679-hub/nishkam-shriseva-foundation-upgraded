import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Leaf, Droplets, Users, BookOpen, Sprout, ArrowRight, CheckCircle } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const programs = [
  {
    id: 'environment',
    icon: Leaf,
    title: 'Environment & Ecosystem Conservation',
    tagline: 'Programme Area',
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=75&auto=format&fit=crop',
    imageAlt: 'Tree plantation volunteers in rural Maharashtra',
    paragraphs: [
      "India's rich biodiversity is under increasing pressure from rapid urbanisation, deforestation, and climate change. Nishkam Shriseva Research Foundation works at the intersection of community action and scientific research to conserve natural ecosystems in rural Maharashtra, with a particular focus on the ecologically sensitive Western Ghats region.",
      'Our environment programmes engage local communities — especially farmers and tribal populations — as active stewards of the land. By combining traditional ecological knowledge with modern conservation methods, we have helped restore native plant species, reduce soil erosion, and protect watershed areas that serve thousands of households.',
      'We believe that environmental sustainability and community wellbeing are inseparable. Every tree planted, every wetland restored, and every awareness campaign conducted brings us closer to a future where nature and people thrive together.',
    ],
    bullets: [
      'Mass tree plantation drives involving schools, gram panchayats, and youth volunteers',
      'Biodiversity mapping and documentation of native flora and fauna',
      'Wetland and watershed restoration in collaboration with local authorities',
      'Solid waste management and plastic-free village campaigns',
      'Environmental education programmes in rural government schools',
      'Climate resilience workshops for farming communities',
    ],
  },
  {
    id: 'water',
    icon: Droplets,
    title: 'Water Conservation & Sanitation',
    tagline: 'Programme Area',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    image: 'https://images.unsplash.com/photo-1614935151651-0bea6508db6b?w=800&q=75&auto=format&fit=crop',
    imageAlt: 'Rural water conservation project in Maharashtra village',
    paragraphs: [
      'Access to clean water remains one of the most pressing challenges facing rural India. In water-stressed districts of Maharashtra, communities — especially women and children — spend hours each day fetching water from distant and often contaminated sources. NSRF works directly in these villages to build sustainable, community-managed water systems.',
      'Our water conservation initiatives encompass rainwater harvesting structures, community borewell maintenance, check dams, and percolation ponds. We work closely with gram panchayats to ensure that infrastructure is owned and maintained by the community long after project completion, ensuring lasting impact.',
      'Alongside water access, sanitation and hygiene awareness are integral to our approach. Open defecation-free village campaigns, construction of household and community toilets, and hygiene education sessions have contributed to measurable improvements in public health indicators in our programme areas.',
    ],
    bullets: [
      'Construction and maintenance of rainwater harvesting structures',
      'Installation of water purification units in schools and anganwadis',
      'Community toilet construction and open defecation-free village campaigns',
      'Restoration of traditional step wells and village ponds',
      'Hygiene and menstrual health awareness for adolescent girls',
      'Training village water committees for long-term system management',
    ],
  },
  {
    id: 'women',
    icon: Users,
    title: 'Women Empowerment',
    tagline: 'Programme Area',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=75&auto=format&fit=crop',
    imageAlt: 'Women self-help group meeting in rural Maharashtra',
    paragraphs: [
      "Rural women in Maharashtra are among the most resilient yet underserved members of society. Despite bearing the weight of household responsibilities and agricultural labour, they often lack access to financial services, vocational skills, and decision-making platforms. NSRF's Women Empowerment programme works to change this by building individual capability and collective strength.",
      'Our Self-Help Group (SHG) model brings women together in trusted peer networks where they save collectively, access credit, and support one another through shared challenges. These groups become the foundation for a range of interventions — from financial literacy and legal rights awareness to entrepreneurship training and market linkage.',
      'We have witnessed extraordinary transformation as women who once had no independent income begin running successful micro-enterprises, speaking at panchayat meetings, and mentoring the next generation of girls in their communities. Gender equity is not just a programme goal — it is a foundational value across all our work.',
    ],
    bullets: [
      "Formation and strengthening of women's Self-Help Groups (SHGs)",
      'Vocational training in tailoring, food processing, handicrafts, and allied trades',
      'Financial literacy, savings behaviour, and credit access facilitation',
      'Legal rights awareness including land ownership and domestic violence provisions',
      'Entrepreneurship development with market linkage and branding support',
      "Leadership training and facilitation of women's participation in gram panchayats",
    ],
  },
  {
    id: 'skills',
    icon: BookOpen,
    title: 'Youth Skill Development',
    tagline: 'Programme Area',
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=75&auto=format&fit=crop',
    imageAlt: 'Youth vocational training session in rural India',
    paragraphs: [
      "India's demographic dividend can only be harnessed if young people — especially those from rural and marginalised backgrounds — have access to quality education, vocational training, and dignified employment pathways. NSRF's Youth Skill Development programme bridges the gap between rural potential and urban opportunity.",
      'We run structured training programmes in collaboration with certified training partners, equipping young men and women with industry-relevant skills in areas such as computer literacy, hospitality, construction trades, and retail. Our approach emphasises not just technical competency but also soft skills, confidence, and career readiness.',
      'Beyond placement, we invest in long-term mentoring and alumni support to ensure that youth who enter employment are able to sustain and advance in their careers. For those with entrepreneurial aspirations, we provide business development guidance and connections to microfinance institutions.',
    ],
    bullets: [
      'Industry-relevant vocational training in partnership with certified institutions',
      'Digital literacy and computer skills programmes for rural youth',
      'Soft skills, communication, and career readiness workshops',
      'Placement assistance with local and urban employers',
      'Entrepreneurship mentoring and business development support',
      'Scholarship facilitation for higher education and professional courses',
    ],
  },
  {
    id: 'agriculture',
    icon: Sprout,
    title: 'Sustainable Agriculture',
    tagline: 'Programme Area',
    color: 'text-accent',
    bgColor: 'bg-accent/10',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=75&auto=format&fit=crop',
    imageAlt: 'Indian farmer using sustainable farming techniques in Maharashtra',
    paragraphs: [
      'Agriculture remains the backbone of rural Maharashtra, yet smallholder farmers face compounding challenges: erratic rainfall, declining soil fertility, rising input costs, and lack of access to market information. NSRF works alongside farming communities to demonstrate and scale sustainable agricultural practices that improve both productivity and environmental health.',
      'Our agri-research wing collaborates with state agricultural universities and Krishi Vigyan Kendras to trial and disseminate improved crop varieties, organic soil management techniques, and water-efficient irrigation methods. Farmer Field Schools and demonstration plots serve as learning hubs where peer knowledge transfer happens organically.',
      'We give particular attention to crop diversification, reducing dependence on chemical inputs, and connecting farmers to Fair Trade and direct market channels. By strengthening Farmer Producer Groups, we help small cultivators access better prices and reduce their vulnerability to exploitative intermediaries.',
    ],
    bullets: [
      'Organic farming promotion and natural pest management training',
      'Soil health card preparation and soil rejuvenation programmes',
      'Water-efficient irrigation (drip, sprinkler) adoption support',
      'Farmer Field Schools and demonstration plot visits',
      'Crop diversification and intercropping guidance for climate resilience',
      'Farmer Producer Group formation and direct market linkage facilitation',
    ],
  },
];

interface Program {
  id: string;
  icon: React.ElementType;
  title: string;
  tagline: string;
  color: string;
  bgColor: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  bullets: string[];
}

const ProgramSection = ({ program, index }: { program: Program; index: number }) => {
  const { ref, isVisible } = useScrollAnimation(0.12);
  const isImageLeft = index % 2 === 0;
  const Icon = program.icon;

  return (
    <section
      id={program.id}
      className={`section-padding ${index % 2 !== 0 ? 'surface-warm' : ''}`}
      style={{ scrollMarginTop: '80px' }}
    >
      <div ref={ref} className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            className={`${isImageLeft ? 'lg:order-1' : 'lg:order-2 order-1'} transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : isImageLeft
                ? 'opacity-0 -translate-x-8'
                : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl group">
              <img
                src={program.image}
                alt={program.imageAlt}
                className="w-full h-72 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`${isImageLeft ? 'lg:order-2' : 'lg:order-1 order-2'} transition-all duration-700 delay-150 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : isImageLeft
                ? 'opacity-0 translate-x-8'
                : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className={`inline-flex items-center gap-2 ${program.bgColor} ${program.color} px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
              <Icon size={16} />
              {program.tagline}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              {program.title}
            </h2>
            <div className="w-16 h-1 bg-secondary rounded-full mb-6" />

            {program.paragraphs.map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed mb-4 text-sm md:text-base">
                {para}
              </p>
            ))}

            <ul className="space-y-2.5 mt-6 mb-8">
              {program.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                  <CheckCircle size={16} className="text-secondary shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <Link to="/csr-partnership" className="btn-primary">
              Partner With Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgramsPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        const timeout = setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
        return () => clearTimeout(timeout);
      }
    }
  }, [location.hash]);

  return (
    <Layout>
      <PageHero
        title="Our Programs"
        subtitle="Empowering communities through sustainable development initiatives across environment, water, gender, skills, and agriculture."
      />

      {/* Programme Navigator */}
      <div className="sticky top-[72px] z-40 bg-primary text-primary-foreground shadow-md">
        <div className="container-custom overflow-x-auto">
          <div className="flex items-center py-3 gap-1 min-w-max px-2">
            {programs.map((p) => {
              const Icon = p.icon;
              return (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  className="flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-md text-xs font-semibold text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/15 transition-colors shrink-0"
                >
                  <Icon size={14} />
                  {p.title.split(' ').slice(0, 2).join(' ')}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Impact Tagline */}
      <div className="bg-muted py-5 text-center border-b border-border">
        <p className="text-sm font-medium text-muted-foreground">
          <span className="text-secondary font-semibold">Empowering communities</span> through sustainable development initiatives — one village, one family, one life at a time.
        </p>
      </div>

      {programs.map((program, index) => (
        <ProgramSection key={program.id} program={program} index={index} />
      ))}
    </Layout>
  );
};

export default ProgramsPage;
