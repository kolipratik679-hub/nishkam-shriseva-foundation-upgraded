import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import PageHero from '@/components/shared/PageHero';
import SectionHeading from '@/components/shared/SectionHeading';
import { X } from 'lucide-react';
import gallery1 from '@/assets/gallery-1.jpg';
import program1 from '@/assets/program-1.jpg';
import program2 from '@/assets/program-2.jpg';
import program3 from '@/assets/program-3.jpg';
import program4 from '@/assets/program-4.jpg';

const images = [
  { src: gallery1, alt: 'Healthcare Camp', category: 'Healthcare' },
  { src: program1, alt: 'Women Empowerment', category: 'Empowerment' },
  { src: program2, alt: 'Agriculture Research', category: 'Agriculture' },
  { src: program3, alt: 'Education Program', category: 'Education' },
  { src: program4, alt: 'Water Initiative', category: 'Infrastructure' },
];

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <Layout>
      <PageHero title="Gallery" subtitle="A visual journey of our work and impact across communities." />
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="Our Work in Pictures" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img) => (
              <div
                key={img.alt}
                className="rounded-xl overflow-hidden shadow-md card-hover cursor-pointer"
                onClick={() => setSelectedImage(img.src)}
              >
                <img src={img.src} alt={img.alt} className="w-full h-64 object-cover" loading="lazy" />
                <div className="p-4 bg-card">
                  <span className="text-xs font-semibold bg-muted px-3 py-1 rounded-full text-muted-foreground">{img.category}</span>
                  <p className="text-sm font-medium text-foreground mt-2">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm" />
          <div className="relative max-w-4xl w-full">
            <button onClick={() => setSelectedImage(null)} className="absolute -top-10 right-0 text-primary-foreground">
              <X size={28} />
            </button>
            <img src={selectedImage} alt="Gallery" className="w-full rounded-xl shadow-2xl" />
          </div>
        </div>
      )}
    </Layout>
  );
};

export default GalleryPage;
