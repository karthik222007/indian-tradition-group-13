import { useState } from 'react';
import { monuments } from '../data/monuments';
import MonumentCard from '../components/MonumentCard';
import { motion } from 'motion/react';
import { Filter, Search } from 'lucide-react';

export default function MonumentExplorer() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');

  const types = ['All', 'Temple', 'Fort', 'Palace', 'Stupa', 'Cave'];
  const states = ['All', ...new Set(monuments.map(m => m.location))];

  const filteredMonuments = monuments.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) || 
                         m.location.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || m.type === typeFilter;
    const matchesState = stateFilter === 'All' || m.location === stateFilter;
    return matchesSearch && matchesType && matchesState;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Monument <span className="text-saffron">Explorer</span></h1>
          <p className="text-gray-600">Discover the architectural marvels of ancient India across different eras and styles.</p>
        </div>
        
        <div className="w-full md:w-1/2 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search monuments..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gold/30 focus:outline-none focus:ring-2 ring-saffron/50"
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-12 bg-maroon/5 p-6 rounded-2xl border border-gold/10">
        <div className="flex items-center gap-2 mr-4">
          <Filter size={20} className="text-maroon" />
          <span className="font-bold text-maroon">Filters:</span>
        </div>
        
        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-white border border-gold/30 px-4 py-2 rounded-lg text-maroon focus:outline-none"
        >
          {types.map(t => <option key={t} value={t}>{t} Type</option>)}
        </select>

        <select 
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="bg-white border border-gold/30 px-4 py-2 rounded-lg text-maroon focus:outline-none"
        >
          {states.map(s => <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>)}
        </select>
      </div>

      {/* Results */}
      {filteredMonuments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMonuments.map((monument, index) => (
            <motion.div
              key={monument.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <MonumentCard monument={monument} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-2xl text-gray-500">No monuments found matching your filters.</p>
        </div>
      )}
    </div>
  );
}
