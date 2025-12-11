import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    question: "¿Cuánto cuesta una prótesis BionicPrint?",
    answer: "Nuestros modelos mecánicos 'Kinetic-Grip' comienzan en aproximadamente 250€, y los modelos mioeléctricos 'Bio-Sense' rondan los 600€-800€. Esto es hasta un 90% menos que las alternativas tradicionales."
  },
  {
    question: "¿Son resistentes al agua?",
    answer: "Sí. El modelo 'Kinetic-Grip' es totalmente sumergible, ideal para ducharse o nadar. El modelo 'Bio-Sense' es resistente a salpicaduras y polvo, pero no debe sumergirse completamente debido a la electrónica."
  },
  {
    question: "¿Cuánto tiempo tardan en entregarla?",
    answer: "Una vez completado el escaneo 3D y aprobado el diseño, el tiempo de fabricación y ensamblaje es de aproximadamente 72 horas. El tiempo de envío dependerá de tu ubicación."
  },
  {
    question: "¿Necesito viajar para que me tomen medidas?",
    answer: "No necesariamente. Utilizamos tecnología de escaneo 3D móvil. Si tienes un iPhone Pro o iPad reciente, podemos guiarte para hacer el escaneo tú mismo. También tenemos una red de ortopedistas asociados."
  },
  {
    question: "¿Qué materiales utilizan?",
    answer: "La estructura principal está impresa en Nylon PA12 reforzado con fibra de carbono para máxima durabilidad y ligereza. Las zonas de contacto con la piel usan TPU (Termopoliuretano) flexible y antibacteriano."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase mb-2">Dudas Comunes</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Preguntas Frecuentes</h3>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-300 transition-colors"
            >
              <button
                className="w-full px-6 py-5 text-left flex items-center justify-between focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-slate-900 pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-orange-500 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 text-slate-600 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};