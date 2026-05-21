import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Zap } from 'lucide-react';

const links = {
  Tienda: [
    { label: 'Catálogo', path: '/catalog' },
    { label: 'Novedades', path: '/catalog' },
    { label: 'Ofertas', path: '/catalog' },
    { label: 'Outfit Builder', path: '/outfit-builder' },
  ],
  Cuenta: [
    { label: 'Mi Perfil', path: '/profile' },
    { label: 'Mis Pedidos', path: '/profile' },
    { label: 'Favoritos', path: '/profile' },
    { label: 'Fashion Feed', path: '/feed' },
  ],
  Info: [
    { label: 'Sobre Nosotros', path: '/' },
    { label: 'Contacto', path: '/' },
    { label: 'Envíos', path: '/' },
    { label: 'Devoluciones', path: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-purple">
                <Zap size={18} className="text-white" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight">
                LUXE<span className="gradient-text">DRIP</span>
              </span>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Moda futurista streetwear y luxury. Crea tu estilo único con nuestro outfit builder y descubre las últimas tendencias.
            </p>
            <div className="flex gap-3 mt-6">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/30 transition-all duration-200 border border-white/5"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h3 className="font-display font-bold text-sm uppercase tracking-widest text-primary-light mb-4">
                {title}
              </h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-text-secondary text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © 2025 LUXEDRIP. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6 text-text-muted text-sm">
            <span>Privacidad</span>
            <span>Términos</span>
            <span className="flex items-center gap-1">
              Hecho con <span className="text-secondary">♥</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
