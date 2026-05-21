import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { useFavoritesStore } from '../../store/favoritesStore';
import toast from 'react-hot-toast';

const badgeMap = {
  new: <span className="badge-new">New</span>,
  sale: <span className="badge-sale">Sale</span>,
  hot: <span className="badge-hot">🔥 Hot</span>,
};

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCartStore();
  const { toggle, isFavorite } = useFavoritesStore();
  const fav = isFavorite(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, product.sizes?.[2] || product.sizes?.[0] || 'M', product.colors?.[0]);
    toast.success(`${product.name} agregado al carrito 🛍️`);
  };

  const handleFav = (e) => {
    e.preventDefault();
    toggle(product.id);
    toast(fav ? 'Quitado de favoritos' : '❤️ Guardado en favoritos', { duration: 1500 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group card transition-all duration-500 cursor-pointer relative overflow-hidden"
    >
      <Link to={`/product/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-square bg-dark-600 overflow-hidden">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badge && badgeMap[product.badge]}
            {product.originalPrice && (
              <span className="badge-sale">
                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Actions overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute top-3 right-3 flex flex-col gap-2"
          >
            <button
              onClick={handleFav}
              className={`w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-md border transition-all ${
                fav
                  ? 'bg-secondary/30 border-secondary/50 text-secondary'
                  : 'bg-dark-700/80 border-white/10 text-text-secondary hover:text-secondary'
              }`}
            >
              <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-dark-700/80 backdrop-blur-md border border-white/10 text-text-secondary hover:text-white transition-all"
            >
              <Eye size={16} />
            </Link>
          </motion.div>

          {/* Quick add button */}
          <motion.button
            onClick={handleAddToCart}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: hovered ? 0 : 60, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute bottom-3 left-3 right-3 bg-primary/90 backdrop-blur-md text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary transition-colors"
          >
            <ShoppingBag size={15} />
            Agregar al carrito
          </motion.button>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="min-w-0">
              <p className="text-text-muted text-xs uppercase tracking-wider mb-0.5">{product.brand}</p>
              <h3 className="font-display font-bold text-sm leading-tight truncate group-hover:text-primary-light transition-colors">
                {product.name}
              </h3>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={i < Math.floor(product.rating) ? 'text-accent-gold fill-accent-gold' : 'text-dark-400'}
                />
              ))}
            </div>
            <span className="text-text-muted text-xs">({product.reviews})</span>
          </div>

          {/* Colors */}
          <div className="flex items-center gap-1.5 mb-3">
            {product.colors.slice(0, 4).map((color, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border-2 border-white/10 transition-transform hover:scale-125"
                style={{ backgroundColor: color }}
                title={product.colorNames?.[i]}
              />
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-white">S/ {product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-text-muted text-sm line-through">S/ {product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
