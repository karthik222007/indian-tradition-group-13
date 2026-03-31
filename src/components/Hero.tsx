import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=1920" 
          alt="Taj Mahal"
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif font-bold text-heritage-cream mb-6 drop-shadow-2xl"
        >
          Discover the Soul of <span className="text-saffron italic">India</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-heritage-cream/90 mb-10 font-light tracking-wide"
        >
          Explore ancient monuments, vibrant traditions, and the timeless heritage of Bharat.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-maroon" size={20} />
            <input 
              type="text" 
              placeholder="Search monuments, states, eras..." 
              className="w-full pl-12 pr-4 py-4 rounded-full bg-heritage-cream text-maroon focus:outline-none focus:ring-4 ring-gold/50 shadow-2xl"
            />
          </div>
          <button className="bg-saffron text-maroon px-8 py-4 rounded-full font-bold text-lg hover:bg-gold transition-all shadow-xl transform hover:scale-105">
            Start Exploring
          </button>
        </motion.div>
      </div>

      {/* Decorative Border */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-heritage-cream to-transparent" />
    </div>
  );
}
