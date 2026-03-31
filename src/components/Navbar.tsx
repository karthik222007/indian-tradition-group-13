import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { toast } from 'sonner';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, role } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  return (
    <nav className="bg-maroon text-heritage-cream sticky top-0 z-40 shadow-xl border-b-2 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-serif font-bold tracking-wider text-gold"
            >
              BHARAT HERITAGE
            </motion.span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <Link to="/explorer" className="hover:text-saffron transition-colors">Explorer</Link>
            <Link to="/tours" className="hover:text-saffron transition-colors">Virtual Tours</Link>
            <Link to="/learning" className="hover:text-saffron transition-colors">Learning</Link>
            <Link to="/community" className="hover:text-saffron transition-colors">Community</Link>
            
            {user ? (
              <div className="flex items-center gap-6">
                {['Admin', 'Creator', 'Guide'].includes(role || '') && (
                  <Link to="/dashboard" className="text-gold hover:text-saffron transition-colors font-bold border-b border-gold/30">Dashboard</Link>
                )}
                <div className="flex flex-col items-end">
                  <span className="text-xs text-gold font-bold uppercase tracking-tighter">{role}</span>
                  <span className="text-sm opacity-80">{user.email?.split('@')[0]}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-saffron/10 p-2 rounded-full text-saffron hover:bg-saffron hover:text-maroon transition-all"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-saffron px-4 py-2 rounded-full text-maroon font-bold hover:bg-gold transition-all flex items-center gap-2">
                <User size={18} />
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-maroon border-t border-gold px-4 py-6 space-y-4"
        >
          <Link to="/explorer" className="block hover:text-saffron">Explorer</Link>
          <Link to="/tours" className="block hover:text-saffron">Virtual Tours</Link>
          <Link to="/learning" className="block hover:text-saffron">Learning</Link>
          <Link to="/community" className="block hover:text-saffron">Community</Link>
          {user ? (
            <button onClick={handleLogout} className="w-full bg-saffron/10 text-saffron py-2 rounded-full font-bold">Logout</button>
          ) : (
            <Link to="/auth" className="block bg-saffron px-4 py-2 rounded-full text-maroon text-center font-bold">Login</Link>
          )}
        </motion.div>
      )}
    </nav>
  );
}
