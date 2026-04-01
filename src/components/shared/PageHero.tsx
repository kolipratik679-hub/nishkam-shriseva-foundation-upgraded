interface PageHeroProps {
  title: string;
  subtitle?: string;
  bgImage?: string;
}

const PageHero = ({ title, subtitle, bgImage }: PageHeroProps) => (
  <section
    className="relative min-h-[40vh] flex items-center justify-center text-center px-4"
    style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
  >
    <div className="absolute inset-0 bg-primary/80" />
    <div className="relative z-10">
      <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-3">{title}</h1>
      {subtitle && <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">{subtitle}</p>}
    </div>
  </section>
);

export default PageHero;
