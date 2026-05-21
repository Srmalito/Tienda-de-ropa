import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Menu, X, Sparkles, Zap } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';

const navLinks = [
  { path: '/', label: 'Inicio' },
  { path: '/catalog', label: 'Catálogo' },
  { path: '/outfit-builder', label: '✦ Outfit Builder' },
  { path: '/feed', label: 'Fashion Feed' },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, setOpen } = useCartStore();
  const { isAuthenticated, user, setShowAuthModal } = useAuthStore();
  const cartCount = items.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass border-b border-white/5 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-purple group-hover:scale-110 transition-transform duration-300">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-black text-xl tracking-tight">
              LUXE<span className="gradient-text">DRIP</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link text-sm font-medium ${
                  location.pathname === link.path ? 'active text-white' : ''
                } ${link.label.includes('✦') ? 'text-primary-light font-semibold' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/profile"
              className="btn-ghost p-2 rounded-xl hidden md:flex"
              title="Favoritos"
            >
              <Heart size={20} className="text-text-secondary hover:text-secondary transition-colors" />
            </Link>

            <button
              id="cart-btn"
              onClick={() => setOpen(true)}
              className="btn-ghost p-2 rounded-xl relative"
              title="Carrito"
            >
              <ShoppingBag size={20} className="text-text-secondary hover:text-white transition-colors" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full text-xs font-bold flex items-center justify-center text-white shadow-glow-purple"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {isAuthenticated ? (
              <Link to="/profile" className="flex items-center gap-2 btn-ghost px-3 py-2 rounded-xl hidden md:flex">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold">
                  {user?.avatar || user?.name?.charAt(0) || 'U'}
                </div>
                <span className="text-sm font-medium text-text-secondary">{user?.name?.split(' ')[0]}</span>
              </Link>
            ) : (
              <button
                id="login-btn"
                onClick={() => setShowAuthModal(true, 'login')}
                className="btn-primary py-2 px-4 text-sm hidden md:flex items-center gap-2"
              >
                <User size={15} />
                Ingresar
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="btn-ghost p-2 rounded-xl md:hidden"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 glass flex flex-col pt-24 px-6 pb-8 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-2xl font-display font-bold py-3 border-b border-white/5 ${
                    location.pathname === link.path ? 'text-primary-light' : 'text-text-secondary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-3">
              {isAuthenticated ? (
                <Link to="/profile" onClick={() => setMobileOpen(false)} className="btn-secondary text-center">
                  Mi Perfil
                </Link>
              ) : (
                <>
                  <button onClick={() => { setShowAuthModal(true, 'login'); setMobileOpen(false); }} className="btn-primary">
                    Iniciar Sesión
                  </button>
                  <button onClick={() => { setShowAuthModal(true, 'register'); setMobileOpen(false); }} className="btn-secondary">
                    Crear Cuenta
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
