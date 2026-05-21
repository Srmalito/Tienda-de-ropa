import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Zap, Loader } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

export default function AuthModal() {
  const { showAuthModal, authMode, setShowAuthModal, login, register } = useAuthStore();
  const [mode, setMode] = useState(authMode);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate API
    if (mode === 'login') {
      login({ name: form.email.split('@')[0], email: form.email, avatar: form.email.charAt(0).toUpperCase() });
      toast.success('¡Bienvenido de vuelta! 🎉');
    } else {
      register({ name: form.name, email: form.email });
      toast.success('¡Cuenta creada! Bienvenido a LUXEDRIP 🚀');
    }
    setLoading(false);
    setForm({ name: '', email: '', password: '' });
  };

  const toggle = () => setMode(mode === 'login' ? 'register' : 'login');

  return (
    <AnimatePresence>
      {showAuthModal && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowAuthModal(false)}
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md glass rounded-3xl border border-white/10 overflow-hidden">
              {/* Header */}
              <div className="relative p-8 pb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5" />
                <button
                  onClick={() => setShowAuthModal(false)}
                  className="absolute top-4 right-4 btn-ghost p-2 rounded-xl z-10"
                >
                  <X size={20} />
                </button>
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-glow-purple">
                      <Zap size={20} className="text-white" />
                    </div>
                    <span className="font-display font-black text-xl">LUXE<span className="gradient-text">DRIP</span></span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-white">
                    {mode === 'login' ? 'Bienvenido de vuelta' : 'Únete a la tribu'}
                  </h2>
                  <p className="text-text-secondary text-sm mt-1">
                    {mode === 'login' ? 'Inicia sesión para continuar' : 'Crea tu cuenta gratis'}
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-8 pt-4 space-y-4">
                {mode === 'register' && (
                  <div>
                    <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 block">Nombre</label>
                    <input
                      id="register-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Tu nombre"
                      className="input-field"
                    />
                  </div>
                )}
                <div>
                  <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 block">Email</label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="tu@email.com"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 block">Contraseña</label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPw ? 'text' : 'password'}
                      required
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className="input-field pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
                    >
                      {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  id="auth-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-2 mt-2"
                >
                  {loading ? (
                    <Loader size={20} className="animate-spin" />
                  ) : (
                    mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'
                  )}
                </button>

                <div className="text-center pt-2">
                  <span className="text-text-muted text-sm">
                    {mode === 'login' ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                  </span>
                  <button type="button" onClick={toggle} className="text-primary-light font-semibold text-sm hover:text-white transition-colors">
                    {mode === 'login' ? 'Regístrate' : 'Inicia sesión'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
