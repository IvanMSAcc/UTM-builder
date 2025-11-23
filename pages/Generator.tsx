import React, { useState } from 'react';
import { DatabaseConfig, UTMEntry } from '../types';
import { sanitizeInput, isValidUrl, validateInput } from '../utils/urlHelpers';
import { Copy, RefreshCw, Check, AlertCircle, ExternalLink } from 'lucide-react';

interface GeneratorProps {
  db: DatabaseConfig;
  onSave: (entry: UTMEntry) => void;
}

const Generator: React.FC<GeneratorProps> = ({ db, onSave }) => {
  const [form, setForm] = useState({
    url: '',
    id: '',
    source: '',
    medium: '',
    campaign: '',
    term: '',
    content: ''
  });
  
  const [generatedUrl, setGeneratedUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(null);
    // Optional: Clear generated URL on change to avoid stale data, 
    // or keep it. Clearing it forces user to click Generate again for updates.
    if (generatedUrl) setGeneratedUrl(''); 
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    // 1. Required Fields Check
    if (!form.url) {
        setError("La URL del sitio web es obligatoria.");
        return;
    }
    if (!form.source || !form.medium || !form.campaign) {
      setError("Los campos Source, Medium y Campaign son obligatorios.");
      return;
    }

    // 2. Strict Character Validation (Filters)
    const fieldsToValidate = [
        { key: 'source', label: 'Source' },
        { key: 'medium', label: 'Medium' },
        { key: 'campaign', label: 'Campaign' },
        { key: 'term', label: 'Term' },
        { key: 'content', label: 'Content' },
        { key: 'id', label: 'ID' }
    ];

    for (const field of fieldsToValidate) {
        // @ts-ignore
        const value = form[field.key];
        const errorMsg = validateInput(value, field.label);
        if (errorMsg) {
            setError(errorMsg);
            return;
        }
    }

    // 3. Basic URL validation
    let baseUrl = form.url.trim();
    if (!/^https?:\/\//i.test(baseUrl)) {
        baseUrl = 'https://' + baseUrl;
    }

    if (!isValidUrl(baseUrl)) {
        setError("La URL proporcionada no es válida.");
        return;
    }

    // 4. Construct URL
    baseUrl = baseUrl.split('?')[0]; 
    const params = new URLSearchParams();

    if (form.id) params.append('utm_id', sanitizeInput(form.id));
    params.append('utm_source', sanitizeInput(form.source));
    params.append('utm_medium', sanitizeInput(form.medium));
    params.append('utm_campaign', sanitizeInput(form.campaign));
    if (form.term) params.append('utm_term', sanitizeInput(form.term));
    if (form.content) params.append('utm_content', sanitizeInput(form.content));

    const finalUrl = `${baseUrl}?${params.toString()}`;
    setGeneratedUrl(finalUrl);

    // 5. AUTO-SAVE to History
    const entry: UTMEntry = {
      date: new Date().toISOString(),
      url: form.url,
      source: sanitizeInput(form.source),
      medium: sanitizeInput(form.medium),
      campaign: sanitizeInput(form.campaign),
      term: sanitizeInput(form.term),
      content: sanitizeInput(form.content),
      id: sanitizeInput(form.id),
      full_url: finalUrl
    };
    onSave(entry);
  };

  const handleCopy = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setForm({
        url: '',
        id: '',
        source: '',
        medium: '',
        campaign: '',
        term: '',
        content: ''
    });
    setGeneratedUrl('');
    setError(null);
  };

  const inputClass = "w-full bg-primary-900 border border-primary-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 transition-all outline-none text-white placeholder-gray-400";
  const labelClass = "block text-sm font-bold text-gray-700 mb-1";

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">Constructor de UTMs</h2>
            <button onClick={handleReset} className="text-gray-400 hover:text-secondary-500 transition-colors flex items-center gap-1 text-sm font-medium" title="Resetear formulario">
                <RefreshCw className="w-4 h-4" /> Reset
            </button>
        </div>
        
        <form onSubmit={handleGenerate} className="space-y-6">
          <div>
              <label className={labelClass}>Website URL <span className="text-secondary-500">*</span></label>
              <input 
                  type="text" 
                  name="url" 
                  value={form.url}
                  placeholder="ej. makingscience.com/landing" 
                  onChange={handleChange} 
                  className={`${inputClass} py-3`} 
              />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                  <label className={labelClass}>utm_source <span className="text-secondary-500">*</span></label>
                  <input 
                      list="sources" 
                      name="source" 
                      value={form.source}
                      onChange={handleChange} 
                      className={inputClass} 
                      placeholder="Selecciona o escribe..." 
                  />
                  <datalist id="sources">
                      {db.sources.map(s => <option key={s} value={s} />)}
                  </datalist>
              </div>
              
              <div>
                  <label className={labelClass}>utm_medium <span className="text-secondary-500">*</span></label>
                  <input 
                      list="mediums" 
                      name="medium" 
                      value={form.medium}
                      onChange={handleChange} 
                      className={inputClass} 
                      placeholder="Selecciona o escribe..." 
                  />
                  <datalist id="mediums">
                      {db.mediums.map(m => <option key={m} value={m} />)}
                  </datalist>
              </div>

              <div className="md:col-span-2">
                  <label className={labelClass}>utm_campaign <span className="text-secondary-500">*</span></label>
                  <input 
                      type="text" 
                      name="campaign" 
                      value={form.campaign}
                      onChange={handleChange} 
                      className={inputClass} 
                      placeholder="ej. verano_2025" 
                  />
                  <p className="text-xs text-gray-500 mt-1">Nombre de la promoción o iniciativa estratégica.</p>
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">utm_term <span className="text-xs text-gray-400 font-normal">(Opcional)</span></label>
                  <input type="text" name="term" value={form.term} onChange={handleChange} className={inputClass} placeholder="Palabra clave" />
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">utm_content <span className="text-xs text-gray-400 font-normal">(Opcional)</span></label>
                  <input type="text" name="content" value={form.content} onChange={handleChange} className={inputClass} placeholder="Variante de anuncio" />
              </div>
              
              <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-600 mb-1">utm_id <span className="text-xs text-gray-400 font-normal">(Opcional)</span></label>
                  <input type="text" name="id" value={form.id} onChange={handleChange} className={inputClass} placeholder="ID de campaña" />
              </div>
          </div>

          {/* RESULT SECTION - PLACED BEFORE THE GENERATE BUTTON */}
          <div className={`transition-all duration-300 overflow-hidden ${generatedUrl ? 'max-h-[400px] opacity-100 py-4' : 'max-h-0 opacity-0'}`}>
              <div className="bg-primary-900 text-white p-6 rounded-xl shadow-xl border-t-4 border-secondary-500">
                  <h3 className="text-lg font-bold mb-4 text-white flex items-center gap-2">
                      <Check className="w-5 h-5 text-secondary-500" />
                      URL Lista (Guardada automáticamente)
                  </h3>
                  
                  <div className="bg-primary-800 p-4 rounded-lg border border-primary-700 mb-4 break-all font-mono text-sm leading-relaxed text-gray-300 shadow-inner">
                      {generatedUrl}
                  </div>

                  <div className="flex gap-4">
                      <button 
                          type="button"
                          onClick={handleCopy} 
                          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all duration-300 transform ${
                              copied 
                              ? 'bg-green-500 text-white border-green-500 scale-105' 
                              : 'bg-white text-primary-600 border border-gray-200 hover:border-primary-400 hover:text-primary-700 hover:shadow-xl hover:scale-105 active:scale-95'
                          }`}
                      >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          {copied ? '¡COPIADO!' : 'COPIAR AL PORTAPAPELES'}
                      </button>

                      <a 
                          href={generatedUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-6 flex items-center justify-center gap-2 py-3 rounded-lg font-medium text-secondary-400 hover:text-white hover:bg-primary-700 transition-colors text-sm border border-transparent hover:border-primary-600"
                      >
                          <ExternalLink className="w-4 h-4" />
                          Probar
                      </a>
                  </div>
              </div>
          </div>

          {error && (
              <div className="p-4 bg-secondary-50 border border-secondary-100 text-secondary-700 text-sm rounded-lg flex items-start gap-3 animate-pulse">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div>
                      <span className="font-bold block mb-1">Error de Validación:</span> 
                      {error}
                  </div>
              </div>
          )}

          <div className="pt-2">
              <button type="submit" className="w-full bg-secondary-500 text-white font-bold py-3.5 rounded-lg hover:bg-secondary-600 transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2 transform hover:-translate-y-0.5">
                  <RefreshCw className="w-5 h-5" />
                  GENERAR URL
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Generator;