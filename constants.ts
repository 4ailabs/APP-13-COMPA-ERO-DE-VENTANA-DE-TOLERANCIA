import { LevelInfo, Zone } from './types';

export const LEVEL_DATA: Record<number, LevelInfo> = {
  10: { level: 10, label: "Muy Activado", description: "Pánico, no puedo pensar, caos interno", emoji: "🤯", zone: "hyper", colorClass: "text-red-600", bgGradient: "from-red-500 to-orange-500" },
  9: { level: 9, label: "Muy Ansioso", description: "Todo urge, estoy abrumado, peligro", emoji: "😰", zone: "hyper", colorClass: "text-red-500", bgGradient: "from-red-400 to-orange-400" },
  8: { level: 8, label: "Activado", description: "Tenso, acelerado, defensivo", emoji: "⚡", zone: "hyper", colorClass: "text-orange-500", bgGradient: "from-orange-400 to-amber-400" },
  7: { level: 7, label: "Alerta Alta", description: "Nervioso pero funcional, vigilancia", emoji: "👀", zone: "hyper", colorClass: "text-orange-400", bgGradient: "from-orange-300 to-amber-300" },
  6: { level: 6, label: "Borde Superior", description: "Activado pero manejable, enfocado", emoji: "🤔", zone: "window", colorClass: "text-green-600", bgGradient: "from-green-400 to-emerald-400" },
  5: { level: 5, label: "Centro de Ventana", description: "Presente, calmado, fluidez, claridad", emoji: "😌", zone: "window", colorClass: "text-green-500", bgGradient: "from-green-300 to-emerald-300" },
  4: { level: 4, label: "Borde Inferior", description: "Tranquilo, relajado, quizás algo lento", emoji: "🧘", zone: "window", colorClass: "text-green-600", bgGradient: "from-emerald-400 to-teal-400" },
  3: { level: 3, label: "Baja Energía", description: "Cansado, desconectando, neblina mental", emoji: "🥱", zone: "hypo", colorClass: "text-blue-500", bgGradient: "from-blue-300 to-slate-400" },
  2: { level: 2, label: "Muy Baja Energía", description: "Difícil actuar, pesadez, entumecimiento", emoji: "🌫️", zone: "hypo", colorClass: "text-blue-600", bgGradient: "from-blue-400 to-slate-500" },
  1: { level: 1, label: "Colapso", description: "Desconectado, sin respuesta, vacío", emoji: "🌑", zone: "hypo", colorClass: "text-slate-700", bgGradient: "from-slate-600 to-gray-700" },
};

export const CAUSE_TAGS = [
  "Trabajo", "Familia", "Salud", "Dinero", "Relaciones", 
  "Noticias", "Cansancio", "Ruido", "Soledad", "Sin razón clara"
];

export const getZoneFromLevel = (level: number): Zone => {
  if (level >= 7) return 'hyper';
  if (level <= 3) return 'hypo';
  return 'window';
};

export const ZONE_COLORS = {
  hyper: "#f97316", // Orange-500
  window: "#22c55e", // Green-500
  hypo: "#475569",   // Slate-600
};