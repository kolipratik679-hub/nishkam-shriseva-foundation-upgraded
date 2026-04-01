import { useState, useEffect, useCallback } from 'react';
import { X, Loader2 } from 'lucide-react';

const LeadPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', type: 'CSR Partnership', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [scrollReady, setScrollReady] = useState(false);
  const [timerReady, setTimerReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('leadPopupShown')) return;

    const timer = setTimeout(() => setTimerReady(true), 7000);

    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 30) {
        setScrollReady(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', handleScroll); };
  }, []);

  useEffect(() => {
    if (scrollReady && timerReady && !sessionStorage.getItem('leadPopupShown')) {
      sessionStorage.setItem('leadPopupShown', 'true');
      setIsOpen(true);
    }
  }, [scrollReady, timerReady]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate submission
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      setTimeout(() => setIsOpen(false), 2000);
    }, 800);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsOpen(false)} />
      <div className="relative bg-card rounded-xl shadow-2xl max-w-md w-full p-6 md:p-8 animate-in zoom-in-95 fade-in duration-300">
        <button onClick={() => setIsOpen(false)} className="absolute top-3 right-3 text-muted-foreground hover:text-foreground p-1" aria-label="Close popup">
          <X size={20} />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">✓</div>
            <h3 className="font-display text-xl font-bold text-primary">Thank You!</h3>
            <p className="text-muted-foreground mt-2">We'll be in touch soon.</p>
          </div>
        ) : (
          <>
            <h3 className="font-display text-lg md:text-xl font-bold text-primary mb-1">
              Let's Work Together for Sustainable Impact
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Partner with Nishkam Shriseva Research Foundation to create meaningful change.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                required type="text" placeholder="Your Name" maxLength={100}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                required type="email" placeholder="Email Address" maxLength={255}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <input
                required type="tel" placeholder="Phone Number" maxLength={15} pattern="[0-9+\-\s]{7,15}"
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <select
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option>CSR Partnership</option>
                <option>Volunteer</option>
                <option>General Inquiry</option>
              </select>
              <textarea
                placeholder="Message (optional)" rows={2} maxLength={1000}
                className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
              <button type="submit" disabled={isLoading} className="btn-primary w-full justify-center">
                {isLoading ? <><Loader2 size={18} className="animate-spin" /> Submitting...</> : 'Submit Inquiry'}
              </button>
            </form>
            <p className="text-xs text-muted-foreground text-center mt-3">
              🔒 Your information is secure and will not be shared.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LeadPopup;
