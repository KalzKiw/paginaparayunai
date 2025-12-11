import React from 'react';
import { FEATURES_DATA } from '../constants';

export const Advantages: React.FC = () => {
  return (
    <section id="advantages" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase mb-2">Beneficios Clave</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">
            ¿Por qué elegir <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">BionicPrint</span>?
          </h3>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-lg">
            Revolucionamos la industria protésica con tecnología de escaneo LiDAR y algoritmos de ajuste automático.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES_DATA.map((feature) => (
            <div 
              key={feature.id} 
              className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 md:p-12 bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl shadow-2xl text-center md:text-left md:flex items-center justify-between">
          <div>
            <h4 className="text-2xl md:text-3xl font-bold text-white mb-2">¿Listo para el futuro?</h4>
            <p className="text-orange-100">Contáctanos hoy para un escaneo 3D gratuito.</p>
          </div>
          <button className="mt-6 md:mt-0 px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-slate-100 transition-colors shadow-lg">
            Empezar Ahora
          </button>
        </div>
      </div>
    </section>
  );
};