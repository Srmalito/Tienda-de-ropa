import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Edit2, Trash2, Search, Package, Users,
  TrendingUp, ShoppingBag, Upload, X, Check, LayoutGrid,
} from 'lucide-react';
import { products } from '../data/products';
import toast from 'react-hot-toast';

const stats = [
  { label: 'Productos', value: products.length, icon: Package, color: 'text-primary' },
  { label: 'Pedidos hoy', value: 24, icon: ShoppingBag, color: 'text-secondary' },
  { label: 'Clientes', value: '12.4K', icon: Users, color: 'text-accent-cyan' },
  { label: 'Ingresos', value: 'S/ 48.2K', icon: TrendingUp, color: 'text-accent-gold' },
];

function ProductRow({ product, onDelete, onEdit }) {
  return (
    <motion.tr
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="border-b border-white/5 hover:bg-dark-600/50 transition-colors"
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <img src={product.image} alt={product.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
          <div>
            <p className="font-semibold text-white text-sm">{product.name}</p>
            <p className="text-text-muted text-xs">{product.brand}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className="text-xs px-2.5 py-1 bg-dark-500 rounded-xl text-text-secondary capitalize">{product.category}</span>
      </td>
      <td className="py-4 px-4 font-bold text-primary-light">S/ {product.price}</td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-accent-gold' : 'text-dark-400'}`}>★</span>
          ))}
          <span className="text-text-muted text-xs ml-1">({product.reviews})</span>
        </div>
      </td>
      <td className="py-4 px-4">
        {product.badge ? (
          <span className={`text-xs px-2.5 py-1 rounded-xl font-bold border ${
            product.badge === 'new' ? 'text-primary-light bg-primary/10 border-primary/20' :
            product.badge === 'hot' ? 'text-orange-400 bg-orange-400/10 border-orange-400/20' :
            'text-secondary-light bg-secondary/10 border-secondary/20'
          }`}>
            {product.badge.toUpperCase()}
          </span>
        ) : (
          <span className="text-text-muted text-xs">—</span>
        )}
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(product)}
            className="w-8 h-8 rounded-xl bg-dark-500 hover:bg-primary/20 flex items-center justify-center text-text-secondary hover:text-primary transition-all"
          >
            <Edit2 size={14} />
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="w-8 h-8 rounded-xl bg-dark-500 hover:bg-secondary/20 flex items-center justify-center text-text-secondary hover:text-secondary transition-all"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </motion.tr>
  );
}

function AddProductModal({ onClose }) {
  const [form, setForm] = useState({
    name: '', brand: 'LUXE DRIP', category: 'tops', price: '', description: '', badge: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(`Producto "${form.name}" agregado ✓`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg glass border border-white/10 rounded-3xl overflow-hidden"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-display font-bold text-xl">Nuevo Producto</h2>
          <button onClick={onClose} className="btn-ghost p-2 rounded-xl"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Nombre *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nombre del producto" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Categoría</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                <option value="tops">Tops</option>
                <option value="bottoms">Pantalones</option>
                <option value="jackets">Casacas</option>
                <option value="shoes">Zapatos</option>
                <option value="accessories">Accesorios</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Precio (S/)</label>
              <input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0.00" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Badge</label>
              <select value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} className="input-field">
                <option value="">Sin badge</option>
                <option value="new">New</option>
                <option value="hot">Hot</option>
                <option value="sale">Sale</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Marca</label>
              <input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="input-field" />
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Descripción</label>
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Descripción del producto..." className="input-field resize-none" />
            </div>
            {/* Image upload mock */}
            <div className="col-span-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1.5 block">Imagen</label>
              <div
                onClick={() => toast('📁 Selector de archivos (funcionalidad real requiere backend)', { duration: 2000 })}
                className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center gap-2 cursor-pointer hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <Upload size={24} className="text-text-muted" />
                <p className="text-text-secondary text-sm">Haz clic para subir una imagen</p>
                <p className="text-text-muted text-xs">PNG, JPG hasta 10MB</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancelar</button>
            <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
              <Check size={16} /> Guardar Producto
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default function Admin() {
  const [productList, setProductList] = useState(products);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = productList.filter(
    (p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    toast.success('Producto eliminado ✓');
  };

  const handleEdit = (product) => {
    toast(`Editar: ${product.name}`, { icon: '✏️', duration: 1500 });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-glow-purple">
              <LayoutGrid size={20} className="text-white" />
            </div>
            <h1 className="font-display font-black text-4xl text-white">Panel Admin</h1>
          </div>
          <p className="text-text-secondary">Gestiona productos, pedidos y la tienda</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass border border-white/5 rounded-2xl p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-text-muted text-sm">{stat.label}</span>
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className={`font-display font-black text-2xl ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Products table */}
        <div className="glass border border-white/5 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h2 className="font-display font-bold text-xl flex items-center gap-2">
              <Package size={20} className="text-primary" /> Productos ({filtered.length})
            </h2>
            <div className="flex gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar producto..."
                  className="input-field pl-9 py-2 text-sm sm:w-56"
                />
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="btn-primary flex items-center gap-2 text-sm py-2 flex-shrink-0"
              >
                <Plus size={16} /> Agregar
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {['Producto', 'Categoría', 'Precio', 'Rating', 'Badge', 'Acciones'].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-bold text-text-muted uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <ProductRow key={p.id} product={p} onDelete={handleDelete} onEdit={handleEdit} />
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-16 text-text-muted">
                <Package size={32} className="mx-auto mb-3 opacity-50" />
                <p>No se encontraron productos</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showModal && <AddProductModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
