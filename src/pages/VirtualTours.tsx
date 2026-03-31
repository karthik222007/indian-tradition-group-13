import { motion } from 'motion/react';
import { Play, Clock, User, Globe } from 'lucide-react';

const tours = [
  {
    id: '1',
    title: 'The Eternal Love: Taj Mahal Sunset Tour',
    monument: 'Taj Mahal',
    narrator: 'Dr. Anita Sharma',
    duration: '45 mins',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eaa0ae?auto=format&fit=crop&q=80&w=800',
    type: 'Guided Storytelling'
  },
  {
    id: '2',
    title: 'Mysteries of Ajanta: Ancient Wall Paintings',
    monument: 'Ajanta Caves',
    narrator: 'Prof. Rahul Varma',
    duration: '60 mins',
    image: 'https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&q=80&w=800',
    type: '360° Interactive'
  },
  {
    id: '3',
    title: 'The Pink City: Hawa Mahal Architecture',
    monument: 'Hawa Mahal',
    narrator: 'Meera Rajput',
    duration: '30 mins',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=800',
    type: 'Audio Narration'
  }
];

export default function VirtualTours() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-serif font-bold text-maroon mb-4"
        >
          Virtual <span className="text-saffron">Tours</span>
        </motion.h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Experience the grandeur of India's heritage from the comfort of your home with our immersive guided tours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tours.map((tour, index) => (
          <motion.div
            key={tour.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gold/20 group"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={tour.image} 
                alt={tour.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-saffron p-4 rounded-full text-maroon shadow-2xl transform scale-75 group-hover:scale-100 transition-transform">
                  <Play size={32} fill="currentColor" />
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-gold text-maroon px-3 py-1 rounded-full text-xs font-bold">
                {tour.type}
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl font-serif font-bold text-maroon mb-4 leading-tight">{tour.title}</h3>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-gray-600">
                  <Globe size={18} className="text-saffron" />
                  <span>{tour.monument}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <User size={18} className="text-saffron" />
                  <span>Narrated by {tour.narrator}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={18} className="text-saffron" />
                  <span>{tour.duration}</span>
                </div>
              </div>
              
              <button className="w-full bg-maroon text-heritage-cream py-4 rounded-xl font-bold hover:bg-saffron hover:text-maroon transition-all">
                Start Tour
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 360 Preview Mock */}
      <section className="mt-24 bg-maroon rounded-[3rem] p-12 text-heritage-cream relative overflow-hidden">
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-gold mb-6">Experience 360° Immersion</h2>
            <p className="text-lg text-heritage-cream/80 mb-8">
              Our advanced 360° simulation technology allows you to walk through the corridors of history. Zoom in on intricate carvings, look up at majestic domes, and feel the presence of the past.
            </p>
            <div className="flex gap-4">
              <div className="bg-heritage-cream/10 p-4 rounded-2xl border border-heritage-cream/20">
                <h4 className="font-bold text-gold mb-1">4K Quality</h4>
                <p className="text-sm opacity-60">Crystal clear details</p>
              </div>
              <div className="bg-heritage-cream/10 p-4 rounded-2xl border border-heritage-cream/20">
                <h4 className="font-bold text-gold mb-1">Interactive</h4>
                <p className="text-sm opacity-60">Click to learn more</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-video bg-black/50 rounded-2xl border-4 border-gold/30 flex items-center justify-center overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=800" 
              alt="360 Preview" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 blur-sm"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 text-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 border-2 border-dashed border-gold rounded-full flex items-center justify-center mb-4 mx-auto"
              >
                <Globe size={40} className="text-gold" />
              </motion.div>
              <button className="bg-gold text-maroon px-6 py-2 rounded-full font-bold">Launch Simulator</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
