import React, { useState } from 'react';
import { DatabaseConfig, DEFAULT_DB } from '../types';
import { Plus, Trash2, Settings, Lock } from 'lucide-react';

interface DatabaseProps {
  db: DatabaseConfig;
  setDb: (db: DatabaseConfig) => void;
}

const Database: React.FC<DatabaseProps> = ({ db, setDb }) => {
  const [newSource, setNewSource] = useState('');
  const [newMedium, setNewMedium] = useState('');

  const addSource = () => {
    // Sanitize: lowercase and replace spaces with hyphens to enforce no-spaces rule
    const val = newSource.trim().toLowerCase().replace(/\s+/g, '-');
    if (val && !db.sources.includes(val)) {
      setDb({ ...db, sources: [...db.sources, val] });
      setNewSource('');
    }
  };

  const removeSource = (val: string) => {
    if (DEFAULT_DB.sources.includes(val)) {
        alert("No se puede eliminar un valor predeterminado del sistema.");
        return;
    }
    setDb({ ...db, sources: db.sources.filter(s => s !== val) });
  };

  const addMedium = () => {
    // Sanitize: lowercase and replace spaces with hyphens to enforce no-spaces rule
    const val = newMedium.trim().toLowerCase().replace(/\s+/g, '-');
    if (val && !db.mediums.includes(val)) {
      setDb({ ...db, mediums: [...db.mediums, val] });
      setNewMedium('');
    }
  };

  const removeMedium = (val: string) => {
    if (DEFAULT_DB.mediums.includes(val)) {
        alert("No se puede eliminar un valor predeterminado del sistema.");
        return;
    }
    setDb({ ...db, mediums: db.mediums.filter(m => m !== val) });
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
        action();
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold text-primary-500 flex items-center gap-3">
            <Settings className="w-8 h-8 text-secondary-500" />
            Configuración de Base de Datos
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
            Define los valores estándar para <strong>Sources</strong> y <strong>Mediums</strong>. Estos valores aparecerán en las sugerencias del generador.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Sources Column */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
          <div className="p-5 border-b border-gray-100 bg-gray-50">
             <h3 className="font-bold text-lg text-gray-800">Sources (Fuentes)</h3>
             <p className="text-xs text-gray-500">Orígenes de tráfico permitidos</p>
          </div>
          
          <div className="p-5 border-b border-gray-100 bg-white">
            <div className="flex gap-2">
                <input 
                value={newSource} 
                onChange={(e) => setNewSource(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, addSource)}
                className="flex-1 bg-primary-900 border border-primary-800 rounded-md px-3 py-2 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary-500 outline-none" 
                placeholder="Nueva fuente (ej. tiktok)..." 
                />
                <button onClick={addSource} className="bg-primary-600 text-white px-3 rounded-md hover:bg-primary-700 transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 ml-1">Los espacios se reemplazarán automáticamente por guiones.</p>
          </div>

          <div className="p-3 overflow-y-auto max-h-[400px] flex-1 bg-gray-50">
            <ul className="space-y-2">
                {db.sources.map(s => {
                    const isDefault = DEFAULT_DB.sources.includes(s);
                    return (
                        <li key={s} className="group flex justify-between items-center p-3 bg-white rounded border border-gray-200 shadow-sm hover:shadow-md transition-all">
                            <span className="font-mono text-sm text-gray-700 font-medium">{s}</span>
                            {isDefault ? (
                                <div className="text-gray-300" title="Predeterminado (No editable)">
                                    <Lock className="w-4 h-4" />
                                </div>
                            ) : (
                                <button onClick={() => removeSource(s)} className="text-gray-300 hover:text-secondary-500 transition-colors opacity-0 group-hover:opacity-100" title="Eliminar">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
          </div>
        </div>

        {/* Mediums Column */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
          <div className="p-5 border-b border-gray-100 bg-gray-50">
             <h3 className="font-bold text-lg text-gray-800">Mediums (Medios)</h3>
             <p className="text-xs text-gray-500">Canales de marketing estándar</p>
          </div>
          
          <div className="p-5 border-b border-gray-100 bg-white">
            <div className="flex gap-2">
                <input 
                value={newMedium} 
                onChange={(e) => setNewMedium(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, addMedium)}
                className="flex-1 bg-primary-900 border border-primary-800 rounded-md px-3 py-2 text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-secondary-500 outline-none" 
                placeholder="Nuevo medio (ej. qr-code)..." 
                />
                <button onClick={addMedium} className="bg-primary-600 text-white px-3 rounded-md hover:bg-primary-700 transition-colors shadow-sm">
                    <Plus className="w-5 h-5" />
                </button>
            </div>
             <p className="text-xs text-gray-400 mt-2 ml-1">Los espacios se reemplazarán automáticamente por guiones.</p>
          </div>

          <div className="p-3 overflow-y-auto max-h-[400px] flex-1 bg-gray-50">
            <ul className="space-y-2">
                {db.mediums.map(m => {
                    const isDefault = DEFAULT_DB.mediums.includes(m);
                    return (
                        <li key={m} className="group flex justify-between items-center p-3 bg-white rounded border border-gray-200 shadow-sm hover:shadow-md transition-all">
                            <span className="font-mono text-sm text-gray-700 font-medium">{m}</span>
                            {isDefault ? (
                                <div className="text-gray-300" title="Predeterminado (No editable)">
                                    <Lock className="w-4 h-4" />
                                </div>
                            ) : (
                                <button onClick={() => removeMedium(m)} className="text-gray-300 hover:text-secondary-500 transition-colors opacity-0 group-hover:opacity-100" title="Eliminar">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </li>
                    );
                })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Database;