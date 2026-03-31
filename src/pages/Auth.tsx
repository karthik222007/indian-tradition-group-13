import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { user, role, loading: authLoading } = useAuth();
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

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Check if user exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', result.user.uid));
      if (!userDoc.exists()) {
        // Create profile for new Google user
        await setDoc(doc(db, 'users', result.user.uid), {
          name: result.user.displayName || 'Heritage Explorer',
          email: result.user.email,
          role: 'Enthusiast',
          createdAt: new Date().toISOString()
        });
      }
      toast.success('Signed in with Google!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
        toast.success('Welcome back!');
        navigate('/');
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const userPath = `users/${userCredential.user.uid}`;
        try {
          await setDoc(doc(db, 'users', userCredential.user.uid), {
            name: formData.name,
            email: formData.email,
            role: formData.role,
            createdAt: new Date().toISOString()
          });
          toast.success('Account created successfully!');
          navigate('/');
        } catch (error) {
          // If Firestore fails, delete the Auth user to allow retry
          await userCredential.user.delete();
          handleFirestoreError(error, OperationType.WRITE, userPath);
        }
      }
    } catch (error: any) {
      // Handle JSON error from handleFirestoreError
      let message = error.message;
      try {
        const parsed = JSON.parse(message);
        message = parsed.error || 'Authentication failed';
      } catch (e) {
        // Not JSON
      }
      toast.error(message || 'Authentication failed');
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
              placeholder="••••••••"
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

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gold/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-white text-maroon border-2 border-gold/30 py-4 rounded-xl font-bold text-lg hover:bg-gold/5 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" referrerPolicy="no-referrer" />
            Sign in with Google
          </button>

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
