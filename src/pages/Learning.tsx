import { motion } from 'motion/react';
import { BookOpen, Trophy, Lightbulb, ArrowRight } from 'lucide-react';

const articles = [
  {
    id: '1',
    title: 'The Science Behind Indian Traditions',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Exploring the scientific reasoning behind common Indian practices like Namaste, fasting, and temple architecture.'
  },
  {
    id: '2',
    title: 'Evolution of Indian Architecture',
    category: 'History',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=800',
    excerpt: 'From the Indus Valley Civilization to the grand temples of the South and Mughal marvels.'
  },
  {
    id: '3',
    title: 'Festivals: The Colors of Bharat',
    category: 'Traditions',
    image: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&q=80&w=800',
    excerpt: 'A deep dive into the diverse festivals celebrated across the Indian subcontinent and their meanings.'
  }
];

export default function Learning() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-serif font-bold text-maroon mb-6"
          >
            Interactive <span className="text-saffron">Learning</span>
          </motion.h1>
          <p className="text-xl text-gray-600">
            Expand your knowledge through curated articles, fun facts, and challenging quizzes about Indian heritage.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="bg-maroon text-gold px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl">
            <Trophy size={20} /> Take a Quiz
          </button>
        </div>
      </div>

      {/* Stats/Quick Facts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { icon: <BookOpen className="text-saffron" />, label: 'Articles', count: '150+' },
          { icon: <Trophy className="text-saffron" />, label: 'Quizzes', count: '45' },
          { icon: <Lightbulb className="text-saffron" />, label: 'Fun Facts', count: '500+' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-gold/10 flex items-center gap-6"
          >
            <div className="p-4 bg-maroon/5 rounded-2xl">{stat.icon}</div>
            <div>
              <div className="text-3xl font-bold text-maroon">{stat.count}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Articles Grid */}
      <h2 className="text-3xl font-serif font-bold text-maroon mb-8">Latest Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative h-64 rounded-3xl overflow-hidden mb-6 shadow-xl">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-saffron text-maroon px-4 py-1 rounded-full text-sm font-bold">
                {article.category}
              </div>
            </div>
            <h3 className="text-2xl font-serif font-bold text-maroon mb-3 group-hover:text-saffron transition-colors">
              {article.title}
            </h3>
            <p className="text-gray-600 mb-4 line-clamp-2">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-2 text-maroon font-bold">
              Read Article <ArrowRight size={18} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
