import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2">
            <span className="font-bold text-2xl tracking-tighter text-slate-900">
              Bionic<span className="text-orange-500">Print</span>
            </span>
            <p className="mt-4 text-slate-600 max-w-md leading-relaxed">
              Líderes en fabricación aditiva de prótesis avanzadas. Fusionamos biología y tecnología para restaurar la capacidad humana.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-orange-500 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-slate-600 hover:text-orange-500 transition-colors">Inicio</a></li>
              <li><a href="#about" className="text-slate-600 hover:text-orange-500 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#carousel" className="text-slate-600 hover:text-orange-500 transition-colors">Galería</a></li>
              <li><a href="#advantages" className="text-slate-600 hover:text-orange-500 transition-colors">Ventajas</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-orange-500 mr-3 mt-1" />
                <span className="text-slate-600">Av. TecnoParque 88, Módulo C, Distrito Digital</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-slate-600">+1 (555) 999-8888</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-orange-500 mr-3" />
                <span className="text-slate-600">info@bionicprint.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} BionicPrint. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};