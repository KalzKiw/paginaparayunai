import React from 'react';
import { ProstheticItem, FeatureItem } from './types';
import { DollarSign, Clock, ShieldCheck, Cpu } from 'lucide-react';

export const PROSTHETICS_DATA: ProstheticItem[] = [
  {
    id: 1,
    title: "Kinetic-Grip",
    description: "Diseño mecánico de alta precisión. La primera opción en accesibilidad y funcionalidad. Resistente y ligera.",
    // Blue technical sketch / blueprint style
    imageUrl: "https://images.unsplash.com/photo-1515524738708-327f6b0033a7?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Bio-Sense V1",
    description: "Mioeléctrica básica. Sensores EMG detectan impulsos musculares. Batería USB-C recargable.",
    // High tech futuristic arm
    imageUrl: "https://images.unsplash.com/photo-1589254065909-b7086229d08c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Skins Personalizables",
    description: "Carcasas intercambiables. Desde texturas de madera hasta fibra de carbono o diseños artísticos.",
    // Varied materials/textures visualization
    imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Sport-Leg Dinámica",
    description: "Prótesis de pierna optimizada para el movimiento. Estructura reforzada para soporte y agilidad.",
    // Blue technical leg concept
    imageUrl: "https://images.unsplash.com/photo-1554625298-a83d72242095?q=80&w=1000&auto=format&fit=crop"
  }
];

export const FEATURES_DATA: FeatureItem[] = [
  {
    id: 1,
    title: "Precio Disruptivo",
    description: "Prótesis desde 250€. Hasta un 90% más económicas que las tradicionales (5.000€+), democratizando el acceso.",
    icon: <DollarSign className="w-8 h-8 text-white" />
  },
  {
    id: 2,
    title: "Entrega en 72 Horas",
    description: "Gracias a nuestra granja de impresión 3D y diseño paramétrico, reducimos la espera de meses a días.",
    icon: <Clock className="w-8 h-8 text-white" />
  },
  {
    id: 3,
    title: "Materiales de Grado Aeroespacial",
    description: "Nylon PA12 con fibra de carbono para resistencia estructural y TPU antibacteriano para confort en contacto con la piel.",
    icon: <ShieldCheck className="w-8 h-8 text-white" />
  },
  {
    id: 4,
    title: "Escaneo 3D Móvil",
    description: "Tecnología LiDAR y Structure Sensor para capturar la anatomía con precisión sub-milimétrica sin moldes de yeso.",
    icon: <Cpu className="w-8 h-8 text-white" />
  }
];