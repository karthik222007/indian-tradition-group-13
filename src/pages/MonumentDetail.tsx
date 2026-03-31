import { useParams, Link } from 'react-router-dom';
import { monuments } from '../data/monuments';
import { motion } from 'motion/react';
import { MapPin, History, Info, ArrowLeft, Calendar, Building2 } from 'lucide-react';

export default function MonumentDetail() {
  const { id } = useParams();
  const monument = monuments.find(m => m.id === id);

  if (!monument) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-maroon mb-4">Monument Not Found</h2>
        <Link to="/explorer" className="text-saffron font-bold flex items-center justify-center gap-2">
          <ArrowLeft size={20} /> Back to Explorer
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src={monument.image} 
          alt={monument.name} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link to="/explorer" className="text-gold font-bold flex items-center gap-2 mb-6 hover:text-saffron transition-colors">
                <ArrowLeft size={20} /> Back to Explorer
              </Link>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-heritage-cream mb-4">{monument.name}</h1>
              <div className="flex flex-wrap gap-6 text-heritage-cream/90 text-lg">
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-saffron" />
                  {monument.location}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={20} className="text-saffron" />
                  {monument.era}
                </div>
                <div className="flex items-center gap-2">
                  <Building2 size={20} className="text-saffron" />
                  {monument.type}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-3xl font-serif font-bold text-maroon mb-6 flex items-center gap-3">
              <Info className="text-saffron" /> Overview
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              {monument.description}
            </p>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-xl border border-gold/10">
            <h2 className="text-3xl font-serif font-bold text-maroon mb-6">Cultural Significance</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {monument.significance}
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-serif font-bold text-maroon mb-6">Architecture & Design</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              The architectural style of {monument.name} reflects the peak of {monument.era} craftsmanship. Every stone tells a story of devotion, power, and artistic brilliance that has survived centuries.
            </p>
          </section>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-maroon text-heritage-cream p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-gold mb-6">Plan a Visit</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between border-b border-heritage-cream/10 pb-2">
                <span className="text-heritage-cream/60">Best Time</span>
                <span className="font-bold">Oct - Mar</span>
              </div>
              <div className="flex justify-between border-b border-heritage-cream/10 pb-2">
                <span className="text-heritage-cream/60">Entry Fee</span>
                <span className="font-bold">₹50 - ₹500</span>
              </div>
              <div className="flex justify-between border-b border-heritage-cream/10 pb-2">
                <span className="text-heritage-cream/60">Hours</span>
                <span className="font-bold">Sunrise to Sunset</span>
              </div>
            </div>
            <button className="w-full bg-saffron text-maroon py-4 rounded-xl font-bold hover:bg-gold transition-all">
              Book Virtual Tour
            </button>
          </div>

          <div className="bg-gold/10 p-8 rounded-3xl border border-gold/20">
            <h3 className="text-xl font-serif font-bold text-maroon mb-4">Did You Know?</h3>
            <p className="text-gray-700 italic">
              "India has over 3,600 protected monuments under the Archaeological Survey of India (ASI)."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
