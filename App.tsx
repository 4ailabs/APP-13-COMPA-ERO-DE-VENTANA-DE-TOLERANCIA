import React, { useState, useEffect } from 'react';
import { LogEntry, View } from './types';
import { LEVEL_DATA, CAUSE_TAGS } from './constants';
import VerticalSlider from './components/VerticalSlider';
import HistoryView from './components/HistoryView';
import GuidedExercise from './components/GuidedExercise';
import { BarChart, BookOpen, Home, Plus, ChevronRight, Wind, AlertCircle } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [level, setLevel] = useState(5);
  const [isInteracting, setIsInteracting] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [showLogForm, setShowLogForm] = useState(false);
  const [note, setNote] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showExercise, setShowExercise] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedLogs = localStorage.getItem('tolerance_logs');
    if (savedLogs) {
      setLogs(JSON.parse(savedLogs));
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('tolerance_logs', JSON.stringify(logs));
  }, [logs]);

  const currentInfo = LEVEL_DATA[level];

  const handleLogSubmit = () => {
    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      level: level,
      note: note,
      tags: selectedTags
    };
    setLogs([newLog, ...logs]);
    setShowLogForm(false);
    setNote('');
    setSelectedTags([]);
    // Slight celebration animation could go here
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Derived Background for the whole app based on current level (subtle)
  const appBackground = currentInfo.zone === 'hyper' ? 'bg-orange-50' 
                      : currentInfo.zone === 'window' ? 'bg-green-50' 
                      : 'bg-slate-50';

  return (
    <div className={`min-h-screen ${appBackground} transition-colors duration-500 flex flex-col max-w-md mx-auto relative overflow-hidden shadow-2xl`}>
      
      {/* Exercise Modal */}
      {showExercise && (
        <GuidedExercise 
          zone={currentInfo.zone} 
          onClose={() => setShowExercise(false)}
          onComplete={() => {
            setShowExercise(false);
            // Optionally prompt to log again?
            setShowLogForm(true);
          }}
        />
      )}

      {/* Top Bar */}
      <header className="px-6 py-4 flex justify-between items-center z-20 bg-white/50 backdrop-blur-sm sticky top-0">
        <div>
          <h1 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Mi Ventana</h1>
          <p className="text-xs text-gray-400">
            {new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
        <button 
          onClick={() => setView(view === 'history' ? 'home' : 'history')}
          className="p-2 rounded-full hover:bg-black/5 transition-colors"
        >
          {view === 'history' ? <Home className="text-gray-700" /> : <BarChart className="text-gray-700" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar pb-20">
        
        {view === 'home' && (
          <div className="flex flex-col h-full animate-fade-in">
            
            {/* Slider Section */}
            <div className="flex-none px-4 pt-2">
               {/* Label Overlay */}
               <div className="text-center mb-4 min-h-[5rem] transition-all">
                  <h2 className={`text-3xl font-bold ${currentInfo.colorClass} transition-colors`}>
                    {currentInfo.label}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1 max-w-[200px] mx-auto leading-tight">
                    {currentInfo.description}
                  </p>
               </div>

               <VerticalSlider 
                 value={level} 
                 onChange={setLevel} 
                 isInteracting={isInteracting}
                 setIsInteracting={setIsInteracting}
               />
            </div>

            {/* Actions Section */}
            <div className="flex-1 bg-white rounded-t-[2.5rem] mt-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] p-6 z-20">
              
              {!showLogForm ? (
                <div className="space-y-6">
                  <button 
                    onClick={() => setShowLogForm(true)}
                    className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                  >
                    <Plus size={20} /> Registrar Estado
                  </button>

                  {/* Contextual Recommendation Card */}
                  <div className={`p-5 rounded-2xl border-l-4 shadow-sm ${
                    currentInfo.zone === 'hyper' ? 'bg-orange-50 border-orange-500' :
                    currentInfo.zone === 'window' ? 'bg-green-50 border-green-500' :
                    'bg-slate-100 border-slate-500'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${
                         currentInfo.zone === 'hyper' ? 'bg-orange-200 text-orange-700' :
                         currentInfo.zone === 'window' ? 'bg-green-200 text-green-700' :
                         'bg-slate-200 text-slate-700'
                      }`}>
                        {currentInfo.zone === 'hyper' ? <AlertCircle size={20} /> :
                         currentInfo.zone === 'window' ? <Wind size={20} /> :
                         <AlertCircle size={20} />}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {currentInfo.zone === 'hyper' ? 'Estás en Hiperactivación' :
                           currentInfo.zone === 'window' ? 'Estás en tu Ventana' :
                           'Estás en Hipoactivación'}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1 mb-3">
                          {currentInfo.zone === 'hyper' ? 'Necesitas bajar la energía. Prueba respirar.' :
                           currentInfo.zone === 'window' ? 'Disfruta y ancla este momento.' :
                           'Necesitas activar el cuerpo suavemente.'}
                        </p>
                        <button 
                          onClick={() => setShowExercise(true)}
                          className="text-sm font-bold underline decoration-2 underline-offset-2 hover:text-opacity-80 flex items-center gap-1"
                        >
                          {currentInfo.zone === 'window' ? 'Hacer escaneo de gratitud' : 'Guíame en una técnica'} <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 animate-fade-in-up">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">Guardar registro</h3>
                    <button onClick={() => setShowLogForm(false)} className="text-gray-400">Cancelar</button>
                  </div>
                  
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">¿Qué está pasando? (Opcional)</label>
                    <textarea 
                      className="w-full mt-1 p-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-indigo-500 text-sm"
                      rows={2}
                      placeholder="Nota breve..."
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Factores</label>
                    <div className="flex flex-wrap gap-2">
                      {CAUSE_TAGS.map(tag => (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                            selectedTags.includes(tag) 
                              ? 'bg-indigo-600 text-white' 
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={handleLogSubmit}
                    className="w-full py-4 bg-black text-white rounded-xl font-bold mt-2"
                  >
                    Confirmar
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {view === 'history' && (
          <div className="px-4 py-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Tu Historial</h2>
            <HistoryView logs={logs} />
          </div>
        )}

        {view === 'tips' && (
          <div className="px-6 py-6 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Expandir tu Ventana</h2>
            <p className="text-gray-600">Tu ventana de tolerancia no es fija. Acciones diarias pueden hacerla más grande o más pequeña.</p>
            
            <div className="bg-green-50 p-5 rounded-2xl border border-green-100">
               <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">⬆️ Expanden la ventana</h3>
               <ul className="space-y-2 text-sm text-green-900">
                 <li className="flex gap-2"><span>😴</span> Dormir 7-9 horas</li>
                 <li className="flex gap-2"><span>🏃</span> Ejercicio moderado</li>
                 <li className="flex gap-2"><span>🤝</span> Conexión social segura</li>
                 <li className="flex gap-2"><span>🌳</span> Tiempo en naturaleza</li>
               </ul>
            </div>

            <div className="bg-red-50 p-5 rounded-2xl border border-red-100">
               <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">⬇️ Estrechan la ventana</h3>
               <ul className="space-y-2 text-sm text-red-900">
                 <li className="flex gap-2"><span>😫</span> Estrés crónico</li>
                 <li className="flex gap-2"><span>☕</span> Exceso de estimulantes</li>
                 <li className="flex gap-2"><span>📱</span> Sobredosis de información</li>
                 <li className="flex gap-2"><span>🏚️</span> Aislamiento</li>
               </ul>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-4 flex justify-around items-center z-30">
        <button 
          onClick={() => setView('home')} 
          className={`flex flex-col items-center gap-1 ${view === 'home' ? 'text-black' : 'text-gray-400'}`}
        >
          <Home size={24} strokeWidth={view === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Inicio</span>
        </button>
        <button 
          onClick={() => setView('history')} 
          className={`flex flex-col items-center gap-1 ${view === 'history' ? 'text-black' : 'text-gray-400'}`}
        >
          <BarChart size={24} strokeWidth={view === 'history' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Historial</span>
        </button>
        <button 
          onClick={() => setView('tips')} 
          className={`flex flex-col items-center gap-1 ${view === 'tips' ? 'text-black' : 'text-gray-400'}`}
        >
          <BookOpen size={24} strokeWidth={view === 'tips' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Edu</span>
        </button>
      </nav>

    </div>
  );
}