import { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappMsg = encodeURIComponent(
    'Hello, I would like to connect with Nishkam Shriseva Research Foundation regarding collaboration.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex flex-col gap-2 animate-in slide-in-from-bottom-4 fade-in duration-300">
          <a
            href="tel:+917517516643"
            className="flex items-center gap-2 bg-accent text-accent-foreground px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <Phone size={18} />
            <span className="text-sm font-medium">Call Us</span>
          </a>
          <a
            href={`https://wa.me/917517516643?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            <MessageCircle size={18} />
            <span className="text-sm font-medium">WhatsApp</span>
          </a>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
        aria-label="Contact us"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
};

export default FloatingContact;
