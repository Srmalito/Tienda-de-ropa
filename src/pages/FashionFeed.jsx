import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Bookmark, Sparkles, TrendingUp, Filter } from 'lucide-react';
import { feedPosts, products } from '../data/products';
import toast from 'react-hot-toast';

function FeedCard({ post, index }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const formatNum = (n) => n >= 1000 ? `${(n / 1000).toFixed(1)}K` : n;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group break-inside-avoid mb-6"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <motion.img
          src={post.image}
          alt={`Outfit by ${post.user.name}`}
          className="w-full object-cover"
          style={{ minHeight: index % 3 === 0 ? '320px' : '240px' }}
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent" />

        {/* Save button top right */}
        <button
          onClick={() => { setSaved(!saved); toast(saved ? 'Eliminado de guardados' : '🔖 Outfit guardado', { duration: 1500 }); }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-md border transition-all ${
            saved ? 'bg-primary/40 border-primary/60 text-primary-light' : 'bg-dark-700/70 border-white/10 text-text-secondary'
          }`}
        >
          <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>

        {/* Total price badge */}
        <div className="absolute bottom-3 right-3 glass rounded-xl px-3 py-1 border border-white/10">
          <p className="text-xs font-bold text-primary-light">S/ {post.totalPrice.toFixed(0)}</p>
        </div>

        {/* User info overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold">
            {post.user.avatar}
          </div>
          <div>
            <p className="text-white text-sm font-bold leading-tight">{post.user.name}</p>
            <p className="text-white/60 text-xs">{post.user.username}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-text-secondary text-sm leading-relaxed mb-3">{post.caption}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs text-primary hover:text-primary-light cursor-pointer transition-colors">{tag}</span>
          ))}
        </div>

        {/* Outfit items preview */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
          {post.outfit.map((id) => {
            const product = products.find((p) => p.id === id);
            return product ? (
              <div key={id} className="flex-shrink-0 relative group/item">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover border border-white/10 group-hover/item:border-primary/50 transition-all"
                />
                <div className="absolute -bottom-1 left-0 right-0 bg-dark-900/90 rounded-lg px-1 py-0.5 text-center opacity-0 group-hover/item:opacity-100 transition-opacity">
                  <p className="text-[9px] text-primary-light font-bold">S/{product.price}</p>
                </div>
              </div>
            ) : null;
          })}
          <div className="flex-shrink-0 w-12 h-12 rounded-xl border border-dashed border-white/10 flex items-center justify-center">
            <span className="text-text-muted text-xs">+</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-1.5 transition-all group/like"
            >
              <motion.div whileTap={{ scale: 1.4 }}>
                <Heart
                  size={18}
                  className={liked ? 'text-secondary fill-secondary' : 'text-text-secondary group-hover/like:text-secondary transition-colors'}
                  fill={liked ? 'currentColor' : 'none'}
                />
              </motion.div>
              <span className={`text-sm font-medium ${liked ? 'text-secondary' : 'text-text-secondary'}`}>
                {formatNum(likes)}
              </span>
            </button>

            <button className="flex items-center gap-1.5 text-text-secondary hover:text-white transition-colors">
              <MessageCircle size={18} />
              <span className="text-sm">{formatNum(post.comments)}</span>
            </button>
          </div>

          <button
            onClick={() => toast('🔗 Link copiado al portapapeles', { duration: 1500 })}
            className="flex items-center gap-1.5 text-text-secondary hover:text-primary transition-colors"
          >
            <Share2 size={18} />
            <span className="text-sm">Compartir</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FashionFeed() {
  const [filter, setFilter] = useState('trending');
  const filterOptions = [
    { id: 'trending', label: '🔥 Trending', icon: TrendingUp },
    { id: 'newest', label: '✨ Más nuevos', icon: Sparkles },
    { id: 'saved', label: '🔖 Guardados', icon: Bookmark },
  ];

  // Duplicate posts to fill the masonry grid nicely
  const allPosts = [...feedPosts, ...feedPosts.map((p, i) => ({ ...p, id: p.id + 100 + i }))];

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/30 rounded-full px-4 py-1.5 text-sm text-secondary-light font-semibold mb-4">
            <Sparkles size={14} /> Fashion Community
          </div>
          <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-3">
            Fashion <span className="gradient-text">Feed</span>
          </h1>
          <p className="text-text-secondary max-w-xl mx-auto">
            Descubre outfits creados por la comunidad LUXE DRIP. Inspírate, guarda y comparte tu propio estilo.
          </p>
        </motion.div>

        {/* Filter bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex gap-2">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === opt.id
                    ? 'bg-primary text-white shadow-glow-purple'
                    : 'glass border border-white/10 text-text-secondary hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button className="btn-ghost flex items-center gap-2 text-sm border border-white/10 rounded-xl px-4 py-2">
            <Filter size={16} /> Filtrar
          </button>
        </div>

        {/* Share CTA */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent-cyan/10 border border-white/5 rounded-3xl p-6 mb-10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div>
            <h3 className="font-display font-bold text-lg text-white">¿Tienes un outfit increíble?</h3>
            <p className="text-text-secondary text-sm">Comparte tu look con la comunidad y gana visibilidad</p>
          </div>
          <button
            onClick={() => toast('🚀 Función de subida disponible próximamente', { duration: 2000 })}
            className="btn-primary flex items-center gap-2 flex-shrink-0"
          >
            <Sparkles size={16} /> Subir mi Outfit
          </button>
        </motion.div>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {allPosts.map((post, i) => (
            <FeedCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
