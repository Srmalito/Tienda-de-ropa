import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Heart, Package, Zap, LogOut, Settings, BookMarked,
  ChevronRight, ShoppingBag, User, Edit3, Check,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useOutfitStore } from '../store/outfitStore';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import toast from 'react-hot-toast';

const mockOrders = [
  { id: '#LD-8821', date: '15 May 2025', total: 389.97, status: 'Entregado', items: 3 },
  { id: '#LD-7743', date: '2 May 2025', total: 249.99, status: 'En camino', items: 1 },
  { id: '#LD-6612', date: '18 Abr 2025', total: 559.96, status: 'Entregado', items: 4 },
];

const statusColor = { 'Entregado': 'text-green-400 bg-green-400/10 border-green-400/30', 'En camino': 'text-accent-gold bg-accent-gold/10 border-accent-gold/30' };

export default function Profile() {
  const { user, isAuthenticated, logout, setShowAuthModal, updateUser } = useAuthStore();
  const { favorites } = useFavoritesStore();
  const { savedOutfits, loadSavedOutfit, deleteSavedOutfit } = useOutfitStore();
  const [tab, setTab] = useState('favorites');
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(user?.name || '');

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-glow-purple">
            <User size={40} className="text-white" />
          </div>
          <h2 className="font-display font-black text-3xl text-white mb-3">Tu Perfil</h2>
          <p className="text-text-secondary mb-8">Inicia sesión para ver tus favoritos, pedidos y outfits guardados.</p>
          <div className="flex flex-col gap-3">
            <button onClick={() => setShowAuthModal(true, 'login')} className="btn-primary py-4 text-base">
              Iniciar Sesión
            </button>
            <button onClick={() => setShowAuthModal(true, 'register')} className="btn-secondary py-4 text-base">
              Crear Cuenta
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleSaveName = () => {
    if (newName.trim()) { updateUser({ name: newName.trim() }); toast.success('Nombre actualizado ✓'); }
    setEditingName(false);
  };

  const tabs = [
    { id: 'favorites', label: 'Favoritos', icon: Heart, count: favoriteProducts.length },
    { id: 'outfits', label: 'Outfits', icon: Zap, count: savedOutfits.length },
    { id: 'orders', label: 'Pedidos', icon: Package, count: mockOrders.length },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Profile header card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass border border-white/5 rounded-3xl p-8 mb-8"
          style={{ background: 'linear-gradient(135deg, #111118 0%, #1a0a2e 100%)' }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-black text-white shadow-glow-purple">
                {user?.avatar || user?.name?.charAt(0) || 'U'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-xl border-2 border-dark-900 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>
            </div>

            {/* Name & info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                {editingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                      className="input-field py-1.5 text-xl font-bold max-w-48"
                      autoFocus
                    />
                    <button onClick={handleSaveName} className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                      <Check size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 className="font-display font-black text-3xl text-white">{user?.name}</h1>
                    <button onClick={() => setEditingName(true)} className="text-text-muted hover:text-white transition-colors">
                      <Edit3 size={16} />
                    </button>
                  </>
                )}
              </div>
              <p className="text-text-secondary">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge-new">Miembro Premium</span>
                <span className="text-text-muted text-xs">Desde Mayo 2025</span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6 sm:gap-8">
              {[
                { label: 'Favoritos', value: favoriteProducts.length },
                { label: 'Outfits', value: savedOutfits.length },
                { label: 'Pedidos', value: mockOrders.length },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="font-display font-black text-2xl text-white">{value}</p>
                  <p className="text-text-muted text-xs">{label}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => { logout(); toast('Sesión cerrada ✓', { icon: '👋' }); }}
              className="btn-ghost flex items-center gap-2 text-text-muted hover:text-secondary text-sm border border-white/10 rounded-xl px-4 py-2"
            >
              <LogOut size={16} /> Salir
            </button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto scrollbar-hide">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all flex-shrink-0 ${
                tab === t.id
                  ? 'bg-primary text-white shadow-glow-purple'
                  : 'glass border border-white/10 text-text-secondary hover:text-white'
              }`}
            >
              <t.icon size={16} />
              {t.label}
              {t.count > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${tab === t.id ? 'bg-white/20' : 'bg-dark-500'}`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Favorites */}
          {tab === 'favorites' && (
            <motion.div key="fav" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {favoriteProducts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-5xl mb-4">❤️</p>
                  <p className="font-display font-bold text-xl text-text-secondary mb-2">Sin favoritos aún</p>
                  <p className="text-text-muted mb-6">Explora el catálogo y guarda tus prendas favoritas</p>
                  <Link to="/catalog" className="btn-primary">Explorar catálogo</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {favoriteProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </div>
              )}
            </motion.div>
          )}

          {/* Saved outfits */}
          {tab === 'outfits' && (
            <motion.div key="outfits" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {savedOutfits.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-5xl mb-4">👗</p>
                  <p className="font-display font-bold text-xl text-text-secondary mb-2">Sin outfits guardados</p>
                  <p className="text-text-muted mb-6">Crea tu primer outfit en el builder</p>
                  <Link to="/outfit-builder" className="btn-primary flex items-center gap-2 mx-auto w-fit">
                    <Zap size={18} /> Ir al Outfit Builder
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedOutfits.map((saved, i) => (
                    <motion.div
                      key={saved.id}
                      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                      className="card p-5 hover:border-primary/20 transition-all"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-display font-bold text-white truncate">{saved.name}</h3>
                        <button
                          onClick={() => { deleteSavedOutfit(saved.id); toast('Outfit eliminado'); }}
                          className="text-text-muted hover:text-secondary transition-colors text-xs flex-shrink-0"
                        >
                          Eliminar
                        </button>
                      </div>
                      <div className="flex gap-2 mb-4 flex-wrap">
                        {Object.values(saved.outfit).filter(Boolean).map((item, j) => (
                          <img key={j} src={item.image} alt={item.name} className="w-14 h-14 rounded-2xl object-cover border border-white/10" />
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-lg gradient-text">S/ {saved.totalPrice.toFixed(2)}</span>
                        <Link
                          to="/outfit-builder"
                          onClick={() => loadSavedOutfit(saved)}
                          className="btn-secondary text-sm flex items-center gap-1 py-1.5 px-3"
                        >
                          Editar <ChevronRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="space-y-4">
                {mockOrders.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="glass border border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-dark-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <ShoppingBag size={22} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-display font-bold text-white">{order.id}</p>
                        <p className="text-text-muted text-sm">{order.date} · {order.items} producto{order.items !== 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-xl border ${statusColor[order.status]}`}>
                        {order.status}
                      </span>
                      <span className="font-display font-bold text-xl text-white">S/ {order.total.toFixed(2)}</span>
                      <button className="btn-ghost text-sm flex items-center gap-1 border border-white/10 rounded-xl px-3 py-1.5">
                        Ver <ChevronRight size={14} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
