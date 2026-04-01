import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import program1 from '@/assets/program-1.jpg';
import program2 from '@/assets/program-2.jpg';
import program3 from '@/assets/program-3.jpg';

const posts = [
  { img: program1, title: 'Empowering Women Through Skill Development', excerpt: 'Our women empowerment program has trained over 200 women in vocational skills, enabling them to start their own micro-enterprises...', date: 'March 15, 2026', slug: 'empowering-women' },
  { img: program2, title: 'Sustainable Farming Practices in Maharashtra', excerpt: 'Research findings from our sustainable agriculture program show significant improvements in crop yield and soil health...', date: 'February 28, 2026', slug: 'sustainable-farming' },
  { img: program3, title: 'Digital Classrooms Transforming Rural Education', excerpt: 'Our rural education initiative has established digital classrooms in 10 villages, providing quality education to over 500 children...', date: 'January 20, 2026', slug: 'digital-classrooms' },
];

const BlogPage = () => (
  <Layout>
    <PageHero title="Blog & Updates" subtitle="Stay informed about our work, research, and impact stories." />
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading title="Latest Articles" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="bg-card rounded-xl overflow-hidden shadow-md card-hover border border-border">
              <img src={post.img} alt={post.title} className="w-full h-48 object-cover" loading="lazy" />
              <div className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                  <Calendar size={12} />
                  <time>{post.date}</time>
                </div>
                <h3 className="font-display text-lg font-bold mb-2 text-foreground leading-snug">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                <span className="text-primary text-sm font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default BlogPage;
