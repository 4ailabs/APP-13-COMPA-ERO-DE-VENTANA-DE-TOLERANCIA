import React, { useState, useEffect } from 'react';
import { Zone } from '../types';
import { X, Play, RotateCcw } from 'lucide-react';

interface GuidedExerciseProps {
  zone: Zone;
  onComplete: () => void;
  onClose: () => void;
}

const GuidedExercise: React.FC<GuidedExerciseProps> = ({ zone, onComplete, onClose }) => {
  const [step, setStep] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [instruction, setInstruction] = useState("");
  
  // Exercise Definitions
  const exercise = zone === 'hyper' 
    ? { 
        title: "Respiración 4-7-8", 
        description: "Para bajar la activación y el pánico.",
        steps: [
          { text: "Inhala por la nariz", duration: 4, color: "bg-blue-200" },
          { text: "Sostén el aire", duration: 7, color: "bg-blue-300" },
          { text: "Exhala por la boca (soplido)", duration: 8, color: "bg-blue-100" }
        ],
        cycles: 4
      }
    : zone === 'hypo'
    ? {
        title: "Activación Sensorial", 
        description: "Para reconectar con el cuerpo y subir energía.",
        steps: [
          { text: "Mira a tu alrededor. Encuentra 3 cosas rojas.", duration: 10, color: "bg-orange-100" },
          { text: "Sacude tus manos fuertemente.", duration: 5, color: "bg-orange-200" },
          { text: "Toca una textura fría o dura cerca de ti.", duration: 10, color: "bg-orange-100" },
          { text: "Estírate hacia el techo lo más alto que puedas.", duration: 5, color: "bg-orange-200" }
        ],
        cycles: 1
    }
    : {
        title: "Escaneo de Gratitud",
        description: "Para anclar el estado de bienestar.",
        steps: [
            { text: "Cierra los ojos. Nota dónde sientes calma en tu cuerpo.", duration: 10, color: "bg-green-100" },
            { text: "Piensa en una cosa pequeña que agradeces hoy.", duration: 10, color: "bg-green-200" },
            { text: "Respira esa sensación de gratitud.", duration: 10, color: "bg-green-100" }
        ],
        cycles: 1
    };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isActive && step < exercise.steps.length * exercise.cycles) {
      const currentStepIndex = step % exercise.steps.length;
      const currentStep = exercise.steps[currentStepIndex];
      
      setInstruction(currentStep.text);
      if (timeLeft === 0) setTimeLeft(currentStep.duration);

      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setStep(s => s + 1);
            return 0; // Will reset in next render cycle
          }
          return prev - 1;
        });
      }, 1000);
    } else if (step >= exercise.steps.length * exercise.cycles) {
      // Completed
      setInstruction("¡Ejercicio completado!");
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, step, timeLeft, exercise]);

  const progress = Math.min(100, (step / (exercise.steps.length * exercise.cycles)) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in">
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="font-bold text-lg">{exercise.title}</h2>
        <button onClick={onClose} className="p-2 bg-gray-100 rounded-full">
          <X size={20} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        
        {/* Background Pulse Animation */}
        {isActive && (
           <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-20 transition-all duration-1000 ${isActive ? 'scale-150' : 'scale-100'} ${exercise.steps[step % exercise.steps.length]?.color || 'bg-gray-100'}`} />
        )}

        {/* Content */}
        {!isActive && step === 0 ? (
          <div className="space-y-6 max-w-sm z-10">
             <p className="text-gray-600 text-lg">{exercise.description}</p>
             <button 
                onClick={() => { setIsActive(true); setTimeLeft(exercise.steps[0].duration); }}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
             >
               <Play size={20} /> Comenzar
             </button>
          </div>
        ) : step >= exercise.steps.length * exercise.cycles ? (
          <div className="space-y-6 z-10">
             <div className="text-6xl mb-4">🎉</div>
             <h3 className="text-2xl font-bold text-gray-800">¡Muy bien!</h3>
             <p className="text-gray-600">Tómate un momento para notar cómo te sientes ahora.</p>
             <button 
                onClick={onComplete}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-bold shadow-lg"
             >
               Registrar nuevo estado
             </button>
          </div>
        ) : (
          <div className="space-y-8 z-10">
            <div className="text-3xl font-bold text-gray-800 min-h-[4rem] flex items-center justify-center">
              {instruction}
            </div>
            <div className="text-6xl font-black text-indigo-600 font-mono">
              {timeLeft > 0 ? timeLeft : ''}
            </div>
          </div>
        )}
      </div>

      {/* Footer / Progress */}
      {isActive && (
        <div className="p-8">
           <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
             <div className="bg-indigo-600 h-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
           </div>
           <div className="mt-4 flex justify-center">
              <button onClick={() => { setIsActive(false); setStep(0); }} className="text-gray-400 text-sm flex items-center gap-1 hover:text-gray-600">
                <RotateCcw size={14} /> Reiniciar
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default GuidedExercise;