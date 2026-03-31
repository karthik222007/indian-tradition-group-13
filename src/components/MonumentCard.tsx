import { motion } from 'framer-motion';
import { MapPin, History, ArrowRight } from 'lucide-react';
import { Monument } from '../data/monuments';
import { Link } from 'react-router-dom';

interface Props {
  monument: Monument;
}

export default function MonumentCard({ monument }: Props) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gold/20 group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={monument.image} 
          alt={monument.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-maroon text-gold px-3 py-1 rounded-full text-sm font-bold">
          {monument.type}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-serif font-bold text-maroon mb-2">{monument.name}</h3>
        
        <div className="flex items-center gap-2 text-gray-600 mb-2">
          <MapPin size={16} className="text-saffron" />
          <span className="text-sm">{monument.location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <History size={16} className="text-saffron" />
          <span className="text-sm">{monument.era}</span>
        </div>
        
        <p className="text-gray-700 line-clamp-2 mb-6">
          {monument.description}
        </p>
        
        <Link 
          to={`/monument/${monument.id}`}
          className="flex items-center justify-between w-full bg-maroon/5 p-3 rounded-xl text-maroon font-bold hover:bg-maroon hover:text-heritage-cream transition-all group"
        >
          View Details
          <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
