import Hero from '../components/Hero';
import MonumentCard from '../components/MonumentCard';
import { monuments } from '../data/monuments';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      
      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-maroon mb-4"
          >
            Featured <span className="text-saffron">Monuments</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {monuments.slice(0, 3).map((monument, index) => (
            <motion.div
              key={monument.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <MonumentCard monument={monument} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cultural Section */}
      <section className="bg-maroon text-heritage-cream py-20 mt-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-gold">
              A Legacy of <br /> Traditions
            </h2>
            <p className="text-lg text-heritage-cream/80 mb-8 leading-relaxed">
              Indian culture is a complex tapestry of traditions, religions, and languages that have evolved over thousands of years. From the vibrant festivals of Diwali and Holi to the serene practices of Yoga and Meditation, every aspect of life is a celebration of heritage.
            </p>
            <button className="border-2 border-gold text-gold px-8 py-3 rounded-full font-bold hover:bg-gold hover:text-maroon transition-all">
              Learn More
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&q=80&w=800" 
              alt="Indian Culture" 
              className="rounded-3xl shadow-2xl border-4 border-gold/30"
              referrerPolicy="no-referrer"
            />
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-saffron rounded-full opacity-20 blur-2xl" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
