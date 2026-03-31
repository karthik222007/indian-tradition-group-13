import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ThumbsUp, Share2, Send } from 'lucide-react';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, limit, updateDoc, doc, increment } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner';

interface Post {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  content: string;
  likes: number;
  createdAt: string;
}

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, role } = useAuth();

  useEffect(() => {
    const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Post[];
      setPosts(postsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'comments');
    });

    return unsubscribe;
  }, []);

  const handlePostSubmit = async () => {
    if (!user) {
      toast.error('Please login to post');
      return;
    }

    if (!newPost.trim()) {
      toast.error('Post content cannot be empty');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'comments'), {
        userId: user.uid,
        userName: user.displayName || user.email?.split('@')[0] || 'Anonymous',
        userRole: role || 'Enthusiast',
        content: newPost.trim(),
        likes: 0,
        createdAt: new Date().toISOString()
      });
      setNewPost('');
      toast.success('Post shared successfully!');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'comments');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    if (!user) {
      toast.error('Please login to like posts');
      return;
    }

    try {
      await updateDoc(doc(db, 'comments', postId), {
        likes: increment(1)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `comments/${postId}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold text-maroon mb-4">Heritage <span className="text-saffron">Community</span></h1>
        <p className="text-xl text-gray-600">Connect with fellow enthusiasts, share your experiences, and learn together.</p>
      </div>

      {/* Create Post */}
      <div className="bg-white p-6 rounded-3xl shadow-xl border border-gold/20 mb-12">
        <div className="flex gap-4">
          <img 
            src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'User'}`} 
            alt="User" 
            className="w-12 h-12 rounded-full bg-maroon/10" 
            referrerPolicy="no-referrer" 
          />
          <div className="flex-1">
            <textarea 
              placeholder="Share your heritage experience..." 
              className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 ring-saffron/50 resize-none h-32"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            />
            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-4 text-gray-500">
                <button className="hover:text-maroon transition-colors">Add Photo</button>
                <button className="hover:text-maroon transition-colors">Tag Location</button>
              </div>
              <button 
                onClick={handlePostSubmit}
                disabled={loading}
                className="bg-maroon text-gold px-8 py-2 rounded-full font-bold hover:bg-saffron hover:text-maroon transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Posting...' : 'Post'} <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-8">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-8 rounded-3xl shadow-lg border border-gold/10"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-4">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userName}`} 
                  alt={post.userName} 
                  className="w-14 h-14 rounded-full bg-maroon/5" 
                  referrerPolicy="no-referrer" 
                />
                <div>
                  <h4 className="font-bold text-maroon text-lg">{post.userName}</h4>
                  <p className="text-sm text-saffron font-medium">{post.userRole}</p>
                </div>
              </div>
              <span className="text-gray-400 text-sm">
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-8 whitespace-pre-wrap">
              {post.content}
            </p>
            
            <div className="flex items-center gap-8 pt-6 border-t border-gray-100">
              <button 
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-2 text-gray-500 hover:text-maroon transition-colors"
              >
                <ThumbsUp size={20} /> {post.likes}
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-maroon transition-colors">
                <MessageSquare size={20} /> Discuss
              </button>
              <button className="flex items-center gap-2 text-gray-500 hover:text-maroon transition-colors">
                <Share2 size={20} /> Share
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
