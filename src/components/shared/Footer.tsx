import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50 py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg text-emerald-600 mb-2">PetShop Pro</h3>
            <p className="text-sm text-gray-600">
              Todo lo que tu mascota necesita en un solo lugar. Productos de calidad para perros, gatos, aves y peces.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Enlaces</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              <li><Link to="/catalogo" className="hover:text-emerald-600">Catálogo</Link></li>
              <li><Link to="/track" className="hover:text-emerald-600">Seguir Pedido</Link></li>
              <li><Link to="/login" className="hover:text-emerald-600">Iniciar Sesión</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Contacto</h4>
            <p className="text-sm text-gray-600">contacto@petshoppro.com</p>
            <p className="text-sm text-gray-600">+1 234 567 890</p>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t text-center text-sm text-gray-500">
          © 2025 PetShop Pro. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
