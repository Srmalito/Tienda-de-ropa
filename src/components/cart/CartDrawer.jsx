import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import toast from 'react-hot-toast';

export default function CartDrawer() {
  const { items, isOpen, setOpen, removeItem, updateQuantity, clearCart } = useCartStore();
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleCheckout = () => {
    toast.success('🎉 ¡Pedido procesado! Gracias por tu compra.', { duration: 4000 });
    clearCart();
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 flex flex-col glass border-l border-white/5"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <ShoppingBag size={18} className="text-primary-light" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg">Mi Carrito</h2>
                  <p className="text-text-muted text-xs">{items.length} producto{items.length !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="btn-ghost p-2 rounded-xl">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-20 h-20 bg-dark-600 rounded-3xl flex items-center justify-center">
                    <ShoppingBag size={32} className="text-text-muted" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-lg text-text-secondary">Tu carrito está vacío</p>
                    <p className="text-text-muted text-sm mt-1">Agrega prendas increíbles</p>
                  </div>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.cartId}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="bg-dark-600 rounded-2xl p-4 flex gap-4 border border-white/5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 rounded-xl object-cover bg-dark-500 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display font-semibold text-sm leading-tight">{item.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              {item.size && (
                                <span className="text-xs text-text-muted bg-dark-500 px-2 py-0.5 rounded-lg">
                                  {item.size}
                                </span>
                              )}
                            </div>
                          </div>
                          <button
                            onClick={() => removeItem(item.cartId)}
                            className="text-text-muted hover:text-secondary p-1 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <span className="font-bold text-primary-light">
                            S/ {(item.price * item.quantity).toFixed(2)}
                          </span>
                          <div className="flex items-center gap-2 bg-dark-500 rounded-xl p-1">
                            <button
                              onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-dark-400 hover:bg-primary/20 flex items-center justify-center transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-dark-400 hover:bg-primary/20 flex items-center justify-center transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4">
                {/* Promo */}
                <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-2xl p-3">
                  <Tag size={16} className="text-primary-light flex-shrink-0" />
                  <p className="text-xs text-text-secondary">Envío gratis en pedidos mayores a S/ 200</p>
                </div>
                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-display font-bold text-xl">S/ {total.toFixed(2)}</span>
                </div>
                <button
                  id="checkout-btn"
                  onClick={handleCheckout}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
                >
                  Finalizar Compra
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={clearCart}
                  className="w-full text-text-muted text-sm hover:text-secondary transition-colors"
                >
                  Vaciar carrito
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
