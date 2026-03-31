import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-maroon text-heritage-cream pt-20 pb-10 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-3xl font-serif font-bold text-gold mb-6 tracking-wider">BHARAT HERITAGE</h3>
          <p className="text-heritage-cream/70 max-w-md leading-relaxed">
            Preserving and promoting the rich cultural legacy of India. Join us on a journey through time to explore the monuments, traditions, and stories that define Bharat.
          </p>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-6 text-saffron">Quick Links</h4>
          <ul className="space-y-4 text-heritage-cream/80">
            <li><Link to="/explorer" className="hover:text-gold transition-colors">Monument Explorer</Link></li>
            <li><Link to="/tours" className="hover:text-gold transition-colors">Virtual Tours</Link></li>
            <li><Link to="/learning" className="hover:text-gold transition-colors">Interactive Learning</Link></li>
            <li><Link to="/community" className="hover:text-gold transition-colors">Community Forum</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-xl font-bold mb-6 text-saffron">Contact</h4>
          <ul className="space-y-4 text-heritage-cream/80">
            <li>Email: info@bharatheritage.com</li>
            <li>Phone: +91 123 456 7890</li>
            <li>Address: New Delhi, India</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-heritage-cream/10 text-center text-heritage-cream/50">
        <p>© 2026 Bharat Heritage Explorer. All rights reserved.</p>
      </div>
    </footer>
  );
}
