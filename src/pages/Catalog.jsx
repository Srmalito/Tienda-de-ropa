import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories, styles, seasons, colorsFilter } from '../data/products';

const priceRanges = [
  { label: 'Todos', min: 0, max: Infinity },
  { label: 'Hasta S/ 100', min: 0, max: 100 },
  { label: 'S/ 100 – 200', min: 100, max: 200 },
  { label: 'S/ 200 – 350', min: 200, max: 350 },
  { label: 'S/ 350+', min: 350, max: Infinity },
];

export default function Catalog() {
  const { category } = useParams();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(category || 'all');
  const [activeStyle, setActiveStyle] = useState('');
  const [activeSeason, setActiveSeason] = useState('');
  const [priceRange, setPriceRange] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (category) setActiveCategory(category);
  }, [category]);

  const filtered = products
    .filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.includes(search.toLowerCase()));
      const matchStyle = !activeStyle || p.style === activeStyle;
      const matchSeason = !activeSeason || p.season === activeSeason;
      const range = priceRanges[priceRange];
      const matchPrice = p.price >= range.min && p.price <= range.max;
      return matchCat && matchSearch && matchStyle && matchSeason && matchPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.id - a.id;
      return b.isFeatured - a.isFeatured;
    });

  const clearFilters = () => {
    setActiveCategory('all');
    setActiveStyle('');
    setActiveSeason('');
    setPriceRange(0);
    setSearch('');
  };

  const hasFilters = activeCategory !== 'all' || activeStyle || activeSeason || priceRange > 0 || search;

  const FilterPanel = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-primary-light mb-4">Categoría</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                activeCategory === cat.id
                  ? 'bg-primary/20 text-primary-light border border-primary/30'
                  : 'text-text-secondary hover:text-white hover:bg-dark-600'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-primary-light mb-4">Precio</h3>
        <div className="space-y-2">
          {priceRanges.map((range, i) => (
            <button
              key={range.label}
              onClick={() => setPriceRange(i)}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                priceRange === i
                  ? 'bg-primary/20 text-primary-light border border-primary/30'
                  : 'text-text-secondary hover:text-white hover:bg-dark-600'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-primary-light mb-4">Estilo</h3>
        <div className="flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s}
              onClick={() => setActiveStyle(activeStyle === s ? '' : s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                activeStyle === s
                  ? 'bg-primary/20 text-primary-light border-primary/40'
                  : 'border-white/10 text-text-secondary hover:border-primary/30 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Season */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest text-primary-light mb-4">Temporada</h3>
        <div className="flex flex-wrap gap-2">
          {seasons.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSeason(activeSeason === s ? '' : s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                activeSeason === s
                  ? 'bg-secondary/20 text-secondary-light border-secondary/40'
                  : 'border-white/10 text-text-secondary hover:border-secondary/30 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button onClick={clearFilters} className="w-full btn-ghost border border-white/10 text-sm flex items-center justify-center gap-2">
          <X size={14} /> Limpiar filtros
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-2">
            {activeCategory === 'all' ? 'Catálogo' : categories.find(c => c.id === activeCategory)?.label || 'Catálogo'}
          </h1>
          <p className="text-text-secondary">{filtered.length} producto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}</p>
        </motion.div>

        {/* Search & Sort bar */}
        <div className="flex gap-3 mb-8 flex-wrap">
          <div className="relative flex-1 min-w-60">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              id="catalog-search"
              type="text"
              placeholder="Buscar productos, marcas, tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field pr-10 appearance-none cursor-pointer min-w-40"
            >
              <option value="featured">Destacados</option>
              <option value="newest">Más nuevos</option>
              <option value="price-asc">Precio: menor</option>
              <option value="price-desc">Precio: mayor</option>
              <option value="rating">Mejor rating</option>
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`btn-secondary flex items-center gap-2 lg:hidden ${hasFilters ? 'border-primary/50 text-primary-light' : ''}`}
          >
            <SlidersHorizontal size={16} />
            Filtros {hasFilters && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
          </button>
        </div>

        <div className="flex gap-8">
          {/* Sidebar — desktop */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block w-64 flex-shrink-0"
          >
            <div className="glass border border-white/5 rounded-3xl p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <SlidersHorizontal size={16} className="text-primary" /> Filtros
                </h2>
                {hasFilters && (
                  <button onClick={clearFilters} className="text-xs text-secondary hover:text-white transition-colors">
                    Limpiar
                  </button>
                )}
              </div>
              <FilterPanel />
            </div>
          </motion.aside>

          {/* Mobile sidebar */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setSidebarOpen(false)}
                  className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                />
                <motion.div
                  initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 30 }}
                  className="fixed left-0 top-0 bottom-0 w-80 z-50 glass border-r border-white/5 p-6 overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display font-bold text-xl">Filtros</h2>
                    <button onClick={() => setSidebarOpen(false)} className="btn-ghost p-2 rounded-xl">
                      <X size={20} />
                    </button>
                  </div>
                  <FilterPanel />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-display font-bold text-xl text-text-secondary mb-2">Sin resultados</h3>
                <p className="text-text-muted">Prueba con otros filtros o términos de búsqueda</p>
                <button onClick={clearFilters} className="btn-primary mt-6">Limpiar filtros</button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filtered.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
