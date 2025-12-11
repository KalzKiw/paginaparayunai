import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-orange-100 rounded-full z-0 blur-2xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=1200&auto=format&fit=crop" 
              alt="Ingeniero ajustando prótesis" 
              className="relative z-10 rounded-3xl shadow-2xl border-2 border-slate-100 object-cover h-[500px] w-full"
            />
            {/* Stat Card */}
            <div className="absolute bottom-10 -right-6 bg-white p-6 rounded-xl shadow-xl border border-slate-100 z-20 max-w-xs hidden md:block">
               <p className="text-slate-500 text-sm uppercase tracking-wide font-semibold mb-1">Impacto Global</p>
               <p className="text-3xl font-bold text-slate-900">+40 Millones</p>
               <p className="text-slate-600 text-sm">de personas necesitan prótesis en el mundo.</p>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-orange-500 font-bold tracking-wide uppercase mb-3 text-sm">Nuestra Misión</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Democratizando la <br/>Tecnología Biónica
            </h3>
            
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              En BionicPrint, creemos que la movilidad es un derecho humano, no un lujo. Resolvemos la ineficiencia de la industria tradicional mediante manufactura aditiva.
            </p>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Mientras una prótesis tradicional cuesta entre <span className="font-semibold text-slate-900">5.000€ y 50.000€</span> y tarda meses, nosotros entregamos dispositivos personalizados de alta resistencia por <span className="font-bold text-orange-600">menos de 500€</span> en solo 72 horas.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Dignidad: Diseños futuristas, no hospitalarios.",
                "Transparencia: Precios claros sin costos ocultos.",
                "Agilidad: Iteración rápida basada en feedback real."
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" className="inline-flex items-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-slate-900 hover:bg-slate-800 transition-colors shadow-lg">
              Solicitar Información
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};