import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Zap, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useOutfitStore } from '../store/outfitStore';
import ProductCard from '../components/product/ProductCard';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addItem } = useCartStore();
  const { toggle, isFavorite } = useFavoritesStore();
  const { addToOutfit } = useOutfitStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-6xl mb-4">🔍</p>
          <h2 className="font-display font-bold text-2xl mb-4">Producto no encontrado</h2>
          <Link to="/catalog" className="btn-primary">Ir al catálogo</Link>
        </div>
      </div>
    );
  }

  const fav = isFavorite(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 1) { toast.error('Selecciona una talla'); return; }
    addItem(product, selectedSize || product.sizes[0], product.colors[selectedColor]);
    setAdded(true);
    toast.success(`${product.name} agregado al carrito 🛍️`);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
          <Link to="/catalog" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} /> Volver al catálogo
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="relative aspect-square bg-dark-700 rounded-3xl overflow-hidden border border-white/5">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/40 to-transparent" />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.badge === 'new' && <span className="badge-new">Nuevo</span>}
                {product.badge === 'hot' && <span className="badge-hot">🔥 Hot</span>}
                {product.originalPrice && (
                  <span className="badge-sale">-{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span>
                )}
              </div>
              {/* Fav */}
              <button
                onClick={() => toggle(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-md border transition-all ${
                  fav ? 'bg-secondary/30 border-secondary/50 text-secondary' : 'bg-dark-700/80 border-white/10 text-text-secondary hover:text-secondary'
                }`}
              >
                <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
            <div>
              <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-1">{product.brand}</p>
              <h1 className="font-display font-black text-4xl text-white leading-tight">{product.name}</h1>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-accent-gold fill-accent-gold' : 'text-dark-400'} />
                  ))}
                </div>
                <span className="text-text-secondary text-sm">{product.rating} ({product.reviews} reseñas)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-display font-black text-4xl gradient-text">S/ {product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-text-muted text-xl line-through">S/ {product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-text-secondary leading-relaxed">{product.description}</p>

            {/* Colors */}
            <div>
              <p className="text-sm font-semibold text-text-secondary mb-3">
                Color: <span className="text-white">{product.colorNames[selectedColor]}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                      selectedColor === i ? 'border-primary scale-110 shadow-glow-purple' : 'border-white/20'
                    }`}
                    style={{ backgroundColor: color }}
                    title={product.colorNames[i]}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            {product.sizes.length > 1 && (
              <div>
                <p className="text-sm font-semibold text-text-secondary mb-3">Talla</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                        selectedSize === size
                          ? 'bg-primary border-primary text-white shadow-glow-purple'
                          : 'border-white/15 text-text-secondary hover:border-primary/50 hover:text-white'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="text-xs px-3 py-1 bg-dark-600 border border-white/10 rounded-xl text-text-muted">#{tag}</span>
              ))}
              <span className="text-xs px-3 py-1 bg-dark-600 border border-white/10 rounded-xl text-text-muted">{product.style}</span>
              <span className="text-xs px-3 py-1 bg-dark-600 border border-white/10 rounded-xl text-text-muted">{product.season}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                id="add-to-cart-btn"
                onClick={handleAddToCart}
                className={`btn-primary flex-1 py-4 flex items-center justify-center gap-2 text-base transition-all ${
                  added ? 'bg-green-600 shadow-none' : ''
                }`}
              >
                {added ? <><Check size={20} /> Agregado</> : <><ShoppingBag size={20} /> Agregar al carrito</>}
              </button>
              <button
                onClick={() => { addToOutfit(product); toast.success('Añadido al Outfit Builder ✦'); }}
                className="btn-secondary py-4 px-5 flex items-center gap-2"
                title="Añadir al Outfit Builder"
              >
                <Sparkles size={20} />
              </button>
              <button
                onClick={() => toggle(product.id)}
                className={`py-4 px-5 rounded-2xl border transition-all ${
                  fav ? 'bg-secondary/20 border-secondary/50 text-secondary' : 'border-white/15 text-text-secondary hover:border-secondary/50 hover:text-secondary'
                }`}
              >
                <Heart size={20} fill={fav ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Add to outfit CTA */}
            <Link
              to="/outfit-builder"
              className="flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-2xl p-4 hover:bg-primary/15 transition-all group"
            >
              <Zap size={20} className="text-primary flex-shrink-0" />
              <div>
                <p className="text-sm font-bold text-white">Pruébalo en el Outfit Builder</p>
                <p className="text-xs text-text-muted">Combínalo con otras prendas antes de comprar</p>
              </div>
              <ArrowLeft size={16} className="text-primary ml-auto rotate-180 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="section-title mb-8">También te puede gustar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
