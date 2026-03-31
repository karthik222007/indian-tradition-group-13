import { motion } from 'motion/react';

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-heritage-cream z-50">
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="relative w-24 h-24 flex items-center justify-center"
      >
        {/* Ashoka Chakra Spokes */}
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-full bg-blue-900 opacity-80"
            style={{ transform: `rotate(${i * 15}deg)` }}
          />
        ))}
        {/* Inner Circle */}
        <div className="absolute w-4 h-4 bg-blue-900 rounded-full" />
        {/* Outer Ring */}
        <div className="absolute inset-0 border-4 border-blue-900 rounded-full" />
      </motion.div>
    </div>
  );
}
