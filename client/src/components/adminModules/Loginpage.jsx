import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, ArrowRight, ShieldCheck, Pizza, Utensils, Coffee, IceCream, UtensilsCrossed, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Loginpage = () => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminId === 'admin' && password === 'admin') {
      setIsLoading(true);
      setTimeout(() => {
        navigate('/selection');
      }, 3000);
    } else {
      setError(true);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Animated Background Elements - Same as Registration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-40 blur-sm transform scale-105"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-orange-900/40"></div>

        {/* Floating Orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-20 w-64 h-64 bg-orange-500 rounded-full mix-blend-screen filter blur-[100px] opacity-20"
        />
        <motion.div
          animate={{ y: [0, 30, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20"
        />
      </div>

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-4 border-orange-500/30 border-t-orange-500 rounded-full absolute -top-4 -left-4"
              />
              <motion.div
                key="food-icon"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
                className="bg-orange-500 p-4 rounded-full shadow-[0_0_30px_rgba(249,115,22,0.5)] z-10 relative"
              >
                <Utensils className="w-8 h-8 text-white" />
              </motion.div>
            </div>
            <motion.h2
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-white text-2xl font-bold mt-8 tracking-wider"
            >
              VERIFYING ACCESS...
            </motion.h2>
          </motion.div>
        )}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-10 z-50 pointer-events-none"
          >
            <div className="bg-red-500 text-white rounded-xl shadow-2xl p-4 flex items-center gap-4 pointer-events-auto">
              <div className="bg-white/20 p-2 rounded-lg">
                <X className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">Access Denied</h3>
                <p className="text-sm text-red-100">Invalid Admin ID or Password.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Login Card - Solid White Theme */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden"
      >
        <div className="p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-block bg-orange-50 p-4 rounded-2xl mb-4 border border-orange-100">
              <ShieldCheck className="w-10 h-10 text-orange-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Admin Portal</h1>
            <p className="text-gray-500">Secure access for management only</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Admin ID */}
            <div className={`relative transition-all duration-300 ${focusedField === 'adminId' ? 'scale-[1.02]' : ''}`}>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block ml-1">Admin ID</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  onFocus={() => setFocusedField('adminId')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your admin ID"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Password */}
            <div className={`relative transition-all duration-300 ${focusedField === 'password' ? 'scale-[1.02]' : ''}`}>
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 block ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full group relative px-8 py-4 bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] mt-4"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center justify-center gap-3">
                Login Securely <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </form>

          <div className="mt-8 text-center">
            <span onClick={() => navigate('/')} className="text-sm text-gray-500 hover:text-orange-600 font-medium transition-colors cursor-pointer">
              Back to Home
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Loginpage;
