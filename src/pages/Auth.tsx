import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { user, role, loading: authLoading, login, register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !authLoading && role) {
      navigate('/');
    }
  }, [user, role, authLoading, navigate]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Enthusiast'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        toast.success('Welcome back!');
        navigate('/');
      } else {
        await register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });
        toast.success('Account created successfully!');
        navigate('/');
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-heritage-cream relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/indian-paper.png')]" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gold/20"
      >
        <div className="bg-maroon p-8 text-center text-heritage-cream">
          <h2 className="text-3xl font-serif font-bold text-gold mb-2">
            {isLogin ? 'Welcome Back' : 'Join the Legacy'}
          </h2>
          <p className="text-heritage-cream/70">
            {isLogin ? 'Sign in to explore your heritage' : 'Create an account to start your journey'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-maroon flex items-center gap-2">
                <User size={16} /> Full Name
              </label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:outline-none focus:ring-2 ring-saffron/50"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-maroon flex items-center gap-2">
              <Mail size={16} /> Email Address
            </label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:outline-none focus:ring-2 ring-saffron/50"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-maroon flex items-center gap-2">
              <Lock size={16} /> Password
            </label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:outline-none focus:ring-2 ring-saffron/50"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          {!isLogin && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-maroon flex items-center gap-2">
                <ShieldCheck size={16} /> Your Role
              </label>
              <select 
                className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:outline-none focus:ring-2 ring-saffron/50 bg-white"
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
              >
                <option value="Enthusiast">Cultural Enthusiast</option>
                <option value="Creator">Content Creator</option>
                <option value="Guide">Tour Guide</option>
              </select>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-maroon text-gold py-4 rounded-xl font-bold text-lg hover:bg-saffron hover:text-maroon transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Register Now'}
            {!loading && <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />}
          </button>

          <div className="rounded-2xl border border-gold/20 bg-gold/10 p-4 text-sm text-maroon">
            Account access now uses the MySQL-backed server, so Firebase Google sign-in has been replaced with email and password login.
          </div>

          <div className="text-center pt-4">
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-maroon font-bold hover:text-saffron transition-colors"
            >
              {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
