import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Users, Zap, ChevronRight } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories } from '../data/products';

const stats = [
  { label: 'Productos', value: '500+', icon: Zap },
  { label: 'Clientes', value: '12K+', icon: Users },
  { label: 'Outfits creados', value: '50K+', icon: Sparkles },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const [activeCategory, setActiveCategory] = useState('all');

  const featured = products.filter((p) => p.isFeatured);
  const filtered = activeCategory === 'all'
    ? featured
    : featured.filter((p) => p.category === activeCategory);

  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="absolute inset-0 bg-hero-gradient" />
          {/* Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary/10 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-cyan/5 blur-[150px]" />
        </motion.div>

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#8B5CF6 1px, transparent 1px), linear-gradient(90deg, #8B5CF6 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center max-w-5xl mx-auto px-4">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass border border-primary/30 rounded-full px-4 py-2 text-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="text-text-secondary">Nueva Colección 2025 — </span>
            <span className="text-primary-light font-semibold">Ver ahora</span>
            <ChevronRight size={14} className="text-primary-light" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-6"
          >
            <span className="block text-white">VISTE EL</span>
            <span className="block gradient-text">FUTURO</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
            className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Streetwear y luxury fashion para los que marcan tendencia. Crea tu outfit perfecto con nuestro builder interactivo y conviértete en referente de la moda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/outfit-builder" id="hero-outfit-btn"
              className="btn-primary py-4 px-8 text-base flex items-center gap-2 group">
              <Sparkles size={18} />
              Crear mi Outfit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/catalog" id="hero-catalog-btn"
              className="btn-secondary py-4 px-8 text-base flex items-center gap-2">
              Ver Catálogo
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            className="flex items-center justify-center gap-8 mt-16 flex-wrap"
          >
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                  <Icon size={18} className="text-primary-light" />
                </div>
                <div className="text-left">
                  <p className="font-display font-black text-xl text-white">{value}</p>
                  <p className="text-text-muted text-xs">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent" />
        </motion.div>
      </section>

      {/* ─── OUTFIT BUILDER CTA ─── */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden border border-primary/20 p-8 md:p-16"
            style={{ background: 'linear-gradient(135deg, #0F0F17 0%, #1a0a2e 50%, #0a1628 100%)' }}
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 text-sm text-primary-light font-semibold mb-4">
                  <Sparkles size={14} />
                  Feature Exclusiva
                </div>
                <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4 leading-tight">
                  Crea tu<br /><span className="gradient-text">Outfit Perfecto</span>
                </h2>
                <p className="text-text-secondary text-lg leading-relaxed">
                  Arrastra y suelta prendas sobre tu avatar. Visualiza combinaciones en tiempo real, recibe sugerencias de IA y comparte tu estilo único.
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  {['Drag & Drop', 'IA Suggestions', 'Guardar Outfits', 'Compartir'].map((f) => (
                    <span key={f} className="badge-new">{f}</span>
                  ))}
                </div>
              </div>
              <Link to="/outfit-builder" id="section-outfit-btn"
                className="btn-primary py-5 px-10 text-lg flex items-center gap-3 flex-shrink-0 group">
                <Zap size={22} />
                Empezar Ahora
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={18} className="text-primary" />
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Trending Now</span>
              </div>
              <h2 className="section-title">Lo más buscado</h2>
            </div>
            <Link to="/catalog" className="btn-secondary flex items-center gap-2 text-sm">
              Ver todo <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Category filter */}
          <div className="flex gap-3 overflow-x-auto pb-4 mb-8 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-primary text-white shadow-glow-purple'
                    : 'glass border border-white/10 text-text-secondary hover:text-white hover:border-primary/30'
                }`}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES GRID ─── */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="text-center mb-12"
          >
            <h2 className="section-title">Explora por Categoría</h2>
            <p className="section-subtitle mt-3">Encuentra tu estilo en cada sección</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Tops & Hoodies', cat: 'tops', color: 'from-primary/20 to-primary/5', emoji: '👕', count: '24 productos' },
              { label: 'Pantalones', cat: 'bottoms', color: 'from-secondary/20 to-secondary/5', emoji: '👖', count: '18 productos' },
              { label: 'Casacas', cat: 'jackets', color: 'from-accent-cyan/20 to-accent-cyan/5', emoji: '🧥', count: '12 productos' },
              { label: 'Zapatos', cat: 'shoes', color: 'from-accent-gold/20 to-accent-gold/5', emoji: '👟', count: '30 productos' },
              { label: 'Accesorios', cat: 'accessories', color: 'from-primary/20 to-secondary/10', emoji: '⌚', count: '45 productos' },
              { label: 'Ver Todo', cat: '', color: 'from-white/5 to-transparent', emoji: '✦', count: 'Catálogo completo' },
            ].map((item, i) => (
              <motion.div
                key={item.cat}
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              >
                <Link
                  to={item.cat ? `/catalog/${item.cat}` : '/catalog'}
                  className={`block bg-gradient-to-br ${item.color} border border-white/5 rounded-3xl p-6 hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] group`}
                >
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-primary-light transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-text-muted text-sm mt-1">{item.count}</p>
                  <ArrowRight size={18} className="text-primary mt-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
