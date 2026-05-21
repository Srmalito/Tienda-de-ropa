import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext, DragOverlay, useDraggable, useDroppable,
  PointerSensor, TouchSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import { useOutfitStore, selectTotalPrice, selectItemCount } from '../store/outfitStore';
import {
  Sparkles, Save, Trash2, Share2, ShoppingBag, X,
  ChevronRight, Zap, RotateCcw, BookMarked,
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { products, categories, aiSuggestions } from '../data/products';
import toast from 'react-hot-toast';

/* ── Draggable product mini-card ─────────────────────────── */
function DraggableItem({ product }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: product.id });
  return (
    <motion.div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`relative bg-dark-600 rounded-2xl border overflow-hidden cursor-grab active:cursor-grabbing select-none transition-all ${
        isDragging ? 'opacity-30 border-primary/50' : 'border-white/5 hover:border-primary/30'
      }`}
      style={transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : {}}
    >
      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
      <div className="p-2">
        <p className="text-xs font-semibold text-white truncate">{product.name}</p>
        <p className="text-xs text-primary-light font-bold mt-0.5">S/ {product.price}</p>
      </div>
      {/* Drag hint */}
      <div className="absolute top-1.5 right-1.5 bg-primary/80 rounded-lg px-1.5 py-0.5 text-xs text-white font-bold opacity-0 group-hover:opacity-100">
        ↕
      </div>
    </motion.div>
  );
}

/* ── Drop zone for each avatar slot ─────────────────────── */
function DropZone({ zone, label, icon, currentItem, onRemove }) {
  const { setNodeRef, isOver } = useDroppable({ id: zone });
  return (
    <div
      ref={setNodeRef}
      className={`drop-zone min-h-24 relative transition-all duration-300 ${
        isOver ? 'over scale-[1.02]' : ''
      } ${currentItem ? 'border-primary/30 bg-primary/5' : 'border-white/10'}`}
    >
      {currentItem ? (
        <div className="w-full h-full p-2 flex flex-col items-center gap-1">
          <img src={currentItem.image} alt={currentItem.name} className="w-16 h-16 object-cover rounded-xl" />
          <p className="text-xs text-center font-semibold text-white truncate w-full text-center px-1">{currentItem.name}</p>
          <p className="text-xs text-primary-light font-bold">S/ {currentItem.price}</p>
          <button
            onClick={() => onRemove(zone)}
            className="absolute top-1.5 right-1.5 w-5 h-5 bg-dark-400 hover:bg-secondary/50 rounded-full flex items-center justify-center transition-colors"
          >
            <X size={10} />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1 text-text-muted py-4">
          <span className="text-2xl">{icon}</span>
          <span className="text-xs font-medium">{label}</span>
          <span className="text-[10px] opacity-60">Arrastra aquí</span>
        </div>
      )}
    </div>
  );
}

/* ── Drag overlay (follows cursor) ──────────────────────── */
function DragItem({ product }) {
  return (
    <div className="bg-dark-600 rounded-2xl border border-primary/50 shadow-glow-purple overflow-hidden w-24 rotate-3 opacity-95">
      <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
    </div>
  );
}

/* ── Avatar SVG silhouette ───────────────────────────────── */
function Avatar({ outfit }) {
  return (
    <div className="relative flex items-center justify-center h-full">
      {/* Glow backdrop */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent rounded-3xl" />

      {/* SVG silhouette */}
      <svg viewBox="0 0 200 400" className="h-full max-h-72 w-auto relative z-10 drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Head */}
        <circle cx="100" cy="45" r="28" fill={outfit.head ? '#8B5CF6' : '#1A1A27'} stroke={outfit.head ? '#A78BFA' : '#2D2D45'} strokeWidth="2" className="transition-all duration-500" />

        {/* Neck */}
        <rect x="92" y="70" width="16" height="18" fill={outfit.top ? '#6D28D9' : '#111118'} className="transition-all duration-500" />

        {/* Torso */}
        <path d="M55 88 Q100 82 145 88 L155 190 Q100 198 45 190 Z"
          fill={outfit.top ? '#7C3AED' : '#1A1A27'}
          stroke={outfit.top ? '#8B5CF6' : '#2D2D45'} strokeWidth="1.5"
          className="transition-all duration-500" />

        {/* Arms */}
        <path d="M55 90 Q30 110 25 160 Q30 165 40 162 Q45 130 65 112 Z"
          fill={outfit.top ? '#6D28D9' : '#1A1A27'} className="transition-all duration-500" />
        <path d="M145 90 Q170 110 175 160 Q170 165 160 162 Q155 130 135 112 Z"
          fill={outfit.top ? '#6D28D9' : '#1A1A27'} className="transition-all duration-500" />

        {/* Waist band */}
        <rect x="45" y="188" width="110" height="10" fill={outfit.bottom ? '#4C1D95' : '#0F0F17'} className="transition-all duration-500" />

        {/* Pants legs */}
        <path d="M45 196 Q50 270 48 320 Q65 326 80 320 Q82 265 100 245 Q118 265 120 320 Q135 326 152 320 Q150 270 155 196 Z"
          fill={outfit.bottom ? '#5B21B6' : '#1A1A27'}
          stroke={outfit.bottom ? '#7C3AED' : '#2D2D45'} strokeWidth="1"
          className="transition-all duration-500" />

        {/* Shoes */}
        <ellipse cx="63" cy="338" rx="22" ry="10" fill={outfit.shoes ? '#8B5CF6' : '#1A1A27'} stroke={outfit.shoes ? '#A78BFA' : '#2D2D45'} strokeWidth="1.5" className="transition-all duration-500" />
        <ellipse cx="137" cy="338" rx="22" ry="10" fill={outfit.shoes ? '#8B5CF6' : '#1A1A27'} stroke={outfit.shoes ? '#A78BFA' : '#2D2D45'} strokeWidth="1.5" className="transition-all duration-500" />

        {/* Watch/Accessory indicator */}
        {outfit.accessory && (
          <circle cx="25" cy="145" r="8" fill="#EC4899" stroke="#F472B6" strokeWidth="1.5" className="animate-pulse" />
        )}
        {outfit.head && (
          <rect x="72" y="18" width="56" height="14" rx="4" fill="#6D28D9" stroke="#8B5CF6" strokeWidth="1" />
        )}
      </svg>

      {/* Floating item labels */}
      {Object.entries(outfit).map(([zone, item]) =>
        item ? (
          <motion.div
            key={zone}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-2 left-2"
            style={{ display: 'none' }}
          />
        ) : null
      )}
    </div>
  );
}

/* ── Main OutfitBuilder page ─────────────────────────────── */
export default function OutfitBuilder() {
  const {
    currentOutfit, addToOutfit, removeFromOutfit, clearOutfit,
    saveOutfit, savedOutfits, deleteSavedOutfit, loadSavedOutfit,
    outfitName, setOutfitName, applySuggestion,
  } = useOutfitStore();
  const totalPrice = useOutfitStore(selectTotalPrice);
  const itemCount = useOutfitStore(selectItemCount);
  const { addItem } = useCartStore();

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDragProduct, setActiveDragProduct] = useState(null);
  const [tab, setTab] = useState('build'); // 'build' | 'saved' | 'ai'

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  const catalogProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  const handleDragStart = ({ active }) => {
    setActiveDragProduct(products.find((p) => p.id === active.id));
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveDragProduct(null);
    if (!over) return;
    const product = products.find((p) => p.id === active.id);
    if (product) {
      addToOutfit(product);
      toast.success(`${product.name} añadido al outfit ✦`, { duration: 1500 });
    }
  };

  const handleAddAllToCart = () => {
    const items = Object.values(currentOutfit).filter(Boolean);
    if (!items.length) { toast.error('Tu outfit está vacío'); return; }
    items.forEach((p) => addItem(p, p.sizes?.[2] || p.sizes?.[0] || 'M', p.colors?.[0]));
    toast.success(`🛍️ ${items.length} prendas añadidas al carrito`);
  };

  const handleSave = () => {
    const ok = saveOutfit();
    ok ? toast.success('Outfit guardado ✦') : toast.error('Tu outfit está vacío');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(`Mira mi outfit en LUXEDRIP! Total: S/ ${totalPrice.toFixed(2)}`);
    toast.success('Link copiado al portapapeles 🔗');
  };

  const zones = [
    { zone: 'head', label: 'Cabeza', icon: '🧢' },
    { zone: 'top', label: 'Top', icon: '👕' },
    { zone: 'bottom', label: 'Pantalón', icon: '👖' },
    { zone: 'shoes', label: 'Zapatos', icon: '👟' },
    { zone: 'accessory', label: 'Accesorio', icon: '⌚' },
  ];

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen pt-20 pb-16">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 text-sm text-primary-light font-semibold mb-4">
              <Zap size={14} /> Feature Principal
            </div>
            <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-2">
              Crea tu <span className="gradient-text">Outfit</span>
            </h1>
            <p className="text-text-secondary">Arrastra prendas sobre el avatar para armar tu look perfecto</p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

            {/* ── LEFT: Catalog panel ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 flex flex-col gap-4"
            >
              <div className="glass border border-white/5 rounded-3xl p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary-light mb-3">Prendas</p>

                {/* Category tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
                  {categories.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-xl font-medium transition-all ${
                        activeCategory === cat.id
                          ? 'bg-primary text-white shadow-glow-purple'
                          : 'glass border border-white/10 text-text-secondary hover:text-white'
                      }`}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </div>

                {/* Products grid */}
                <div className="grid grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1 scrollbar-hide">
                  {catalogProducts.map((product) => (
                    <div key={product.id} className="group">
                      <DraggableItem product={product} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ── CENTER: Avatar + drop zones ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
              <div className="glass border border-white/5 rounded-3xl p-6">
                {/* Outfit name input */}
                <div className="flex items-center gap-3 mb-6">
                  <input
                    value={outfitName}
                    onChange={(e) => setOutfitName(e.target.value)}
                    className="input-field text-lg font-display font-bold py-2 flex-1"
                    placeholder="Nombre del outfit..."
                  />
                  <button onClick={clearOutfit} className="btn-ghost p-2 rounded-xl text-text-muted hover:text-secondary" title="Limpiar">
                    <RotateCcw size={18} />
                  </button>
                </div>

                <div className="flex gap-6">
                  {/* Avatar */}
                  <div className="flex-1 min-h-64 flex items-center justify-center">
                    <Avatar outfit={currentOutfit} />
                  </div>

                  {/* Drop zones */}
                  <div className="w-36 flex flex-col gap-3">
                    {zones.map(({ zone, label, icon }) => (
                      <DropZone
                        key={zone}
                        zone={zone}
                        label={label}
                        icon={icon}
                        currentItem={currentOutfit[zone]}
                        onRemove={removeFromOutfit}
                      />
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 mt-6 flex-wrap">
                  <button onClick={handleSave} className="btn-secondary flex items-center gap-2 flex-1 justify-center py-3">
                    <Save size={16} /> Guardar
                  </button>
                  <button onClick={handleShare} className="btn-secondary flex items-center gap-2 flex-1 justify-center py-3">
                    <Share2 size={16} /> Compartir
                  </button>
                  <button
                    onClick={handleAddAllToCart}
                    disabled={itemCount === 0}
                    className="btn-primary flex items-center gap-2 flex-1 justify-center py-3 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag size={16} /> Comprar
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ── RIGHT: Summary + AI + Saved ── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              {/* Tab selector */}
              <div className="glass border border-white/5 rounded-2xl p-1 flex gap-1">
                {[
                  { id: 'build', label: 'Resumen', icon: <Zap size={14} /> },
                  { id: 'ai', label: 'IA Sugerencias', icon: <Sparkles size={14} /> },
                  { id: 'saved', label: 'Guardados', icon: <BookMarked size={14} /> },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold transition-all ${
                      tab === t.id ? 'bg-primary text-white shadow-glow-purple' : 'text-text-secondary hover:text-white'
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {/* Build summary */}
                {tab === 'build' && (
                  <motion.div
                    key="build"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="glass border border-white/5 rounded-3xl p-6 space-y-4"
                  >
                    <h3 className="font-display font-bold text-lg">Tu Outfit</h3>
                    {Object.values(currentOutfit).every((v) => !v) ? (
                      <div className="text-center py-8 text-text-muted">
                        <p className="text-3xl mb-2">👗</p>
                        <p className="text-sm">Arrastra prendas para comenzar</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {zones.map(({ zone, label, icon }) =>
                          currentOutfit[zone] ? (
                            <div key={zone} className="flex items-center gap-3 bg-dark-600 rounded-2xl p-3">
                              <img src={currentOutfit[zone].image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs text-text-muted">{icon} {label}</p>
                                <p className="text-sm font-semibold text-white truncate">{currentOutfit[zone].name}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm font-bold text-primary-light">S/ {currentOutfit[zone].price}</p>
                                <button onClick={() => removeFromOutfit(zone)} className="text-text-muted hover:text-secondary transition-colors mt-1">
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                          ) : null
                        )}
                      </div>
                    )}

                    {/* Total */}
                    {itemCount > 0 && (
                      <div className="border-t border-white/5 pt-4">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-text-secondary">Total del outfit</span>
                          <span className="font-display font-black text-2xl gradient-text">S/ {totalPrice.toFixed(2)}</span>
                        </div>
                        <p className="text-text-muted text-xs">{itemCount} prenda{itemCount !== 1 ? 's' : ''} seleccionada{itemCount !== 1 ? 's' : ''}</p>
                      </div>
                    )}

                    {/* Color harmony */}
                    {itemCount > 1 && (
                      <div className="bg-dark-600 rounded-2xl p-4">
                        <p className="text-xs font-bold text-primary-light mb-2 uppercase tracking-wider">Armonía de colores</p>
                        <div className="flex items-center gap-2 flex-wrap">
                          {Object.values(currentOutfit).filter(Boolean).map((item, i) => (
                            <div key={i} className="flex gap-1">
                              {item.colors.slice(0, 2).map((c, ci) => (
                                <div key={ci} className="w-5 h-5 rounded-full border-2 border-white/10" style={{ backgroundColor: c }} />
                              ))}
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-dark-500 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: `${Math.min(itemCount * 25, 100)}%` }} />
                          </div>
                          <span className="text-xs text-primary-light font-bold">{Math.min(itemCount * 25, 100)}%</span>
                        </div>
                        <p className="text-xs text-text-muted mt-1">
                          {itemCount >= 4 ? '🔥 Combinación excelente' : itemCount >= 2 ? '✦ Buena combinación' : 'Agrega más prendas'}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* AI Suggestions */}
                {tab === 'ai' && (
                  <motion.div
                    key="ai"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="glass border border-white/5 rounded-3xl p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={18} className="text-primary" />
                      <h3 className="font-display font-bold text-lg">IA Styling</h3>
                    </div>
                    <p className="text-text-muted text-sm">Outfits curados por inteligencia artificial</p>

                    <div className="space-y-3">
                      {aiSuggestions.map((sug, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-dark-600 rounded-2xl p-4 border border-white/5 hover:border-primary/30 transition-all group"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-display font-bold text-sm text-white">{sug.name}</p>
                              <p className="text-xs text-text-muted mt-0.5">{sug.vibe}</p>
                            </div>
                            <button
                              onClick={() => { applySuggestion(sug); toast.success(`Outfit "${sug.name}" aplicado ✦`); }}
                              className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1"
                            >
                              Aplicar <ChevronRight size={12} />
                            </button>
                          </div>
                          <div className="flex gap-2">
                            {sug.items.slice(0, 4).map((id) => {
                              const p = products.find((pr) => pr.id === id);
                              return p ? (
                                <img key={id} src={p.image} alt={p.name} className="w-10 h-10 rounded-xl object-cover border border-white/10" />
                              ) : null;
                            })}
                          </div>
                          <p className="text-xs text-primary-light mt-2 font-bold">
                            S/ {sug.items.reduce((s, id) => s + (products.find((p) => p.id === id)?.price || 0), 0).toFixed(2)}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Saved outfits */}
                {tab === 'saved' && (
                  <motion.div
                    key="saved"
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="glass border border-white/5 rounded-3xl p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <BookMarked size={18} className="text-primary" />
                      <h3 className="font-display font-bold text-lg">Guardados</h3>
                    </div>

                    {savedOutfits.length === 0 ? (
                      <div className="text-center py-8 text-text-muted">
                        <p className="text-3xl mb-2">📁</p>
                        <p className="text-sm">Aún no tienes outfits guardados</p>
                        <p className="text-xs mt-1">Crea uno y presiona "Guardar"</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
                        {savedOutfits.map((saved) => (
                          <div key={saved.id} className="bg-dark-600 rounded-2xl p-4 border border-white/5">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-display font-bold text-sm text-white">{saved.name}</p>
                              <button onClick={() => deleteSavedOutfit(saved.id)} className="text-text-muted hover:text-secondary transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="flex gap-1.5 mb-3">
                              {Object.values(saved.outfit).filter(Boolean).map((item, i) => (
                                <img key={i} src={item.image} alt="" className="w-10 h-10 rounded-xl object-cover border border-white/10" />
                              ))}
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-primary-light">S/ {saved.totalPrice.toFixed(2)}</span>
                              <button
                                onClick={() => { loadSavedOutfit(saved); setTab('build'); toast.success('Outfit cargado ✦'); }}
                                className="text-xs text-primary hover:text-primary-light font-semibold flex items-center gap-1 transition-colors"
                              >
                                Cargar <ChevronRight size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Drag overlay */}
      <DragOverlay>
        {activeDragProduct ? <DragItem product={activeDragProduct} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
