import React from 'react';
import { AlertTriangle, CheckCircle, XCircle, Info, Book, Link as LinkIcon, ShieldAlert, FileText } from 'lucide-react';

const Guide: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in font-sans pb-12">
      
      {/* Header */}
      <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-secondary-500">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-3xl font-extrabold text-primary-500 mb-2 flex items-center gap-3">
                    <Book className="w-8 h-8" />
                    Guía de Etiquetado UTM
                </h1>
                <p className="text-gray-500 font-medium ml-1">Making Science - Data & Analytics</p>
            </div>
        </div>

        <div className="mt-6 bg-secondary-50 border-l-4 border-secondary-500 p-5 rounded-r-md flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-secondary-500 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-secondary-800 text-lg">Información a tener en cuenta</h3>
            <p className="text-secondary-700 text-sm mt-1 leading-relaxed">
              Crear un Naming Convention y estandarizar los parámetros UTM es crucial. Si se mantiene la coherencia, puedes evitar confusiones y asegurar el uso correcto de las UTM.
            </p>
          </div>
        </div>
      </div>

      {/* Naming Convention Section */}
      <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-primary-500 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
            <ShieldAlert className="w-6 h-6" />
            Naming Convention y Estandarización
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Estructura generalizada:</strong> Crear un Naming Convention sirve para asegurar una estructura generalizada y evitar errores humanos.
                    </p>
                </div>
                <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Guiones:</strong> Es preferible utilizar <span className="bg-gray-100 px-2 rounded border font-mono font-bold">-</span> (guiones medios) en lugar de <span className="bg-gray-100 px-2 rounded border font-mono font-bold">_</span> (guiones bajos).
                    </p>
                </div>
                <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Coherencia (Case Sensitive):</strong> Mantener la coherencia entre mayúsculas y minúsculas.
                        <br />
                        <span className="text-secondary-600 text-xs font-bold block mt-1">
                            Ej: utm_source=LinkedIn es diferente de utm_source=linkedin.
                        </span>
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Caracteres especiales:</strong> Evitar el uso de:
                        <br />
                        <code className="bg-red-50 text-red-600 px-2 py-1 rounded text-xs mt-1 block w-fit">
                            {`{ } [ ] ^ < > / & % ¿ ? ¡ ! |`}
                        </code>
                    </p>
                </div>
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Acentos:</strong> No utilizar acentos (` ´), diéresis (¨), ñ, ç.
                    </p>
                </div>
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-secondary-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">
                        <strong>Espacios:</strong> Evitar el uso de espacios en blanco.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Basic Aspects Section */}
      <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-primary-500 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
            <Info className="w-6 h-6" />
            Aspectos básicos de la herramienta
        </h2>

        <div className="space-y-6">
            <div className="bg-primary-50 p-6 rounded-lg border border-primary-100">
                <h3 className="text-primary-800 font-bold mb-3 uppercase text-sm tracking-wider">Campos Obligatorios</h3>
                <p className="text-gray-700 text-sm mb-4 italic">
                    "Los valores de los espacios Channel, Campaign, Source y Medium son obligatorios."
                </p>
                <ul className="grid md:grid-cols-2 gap-4 text-sm text-gray-800">
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Channel:</strong> Se refiere a los diferentes canales de adquisición de tráfico (búsqueda orgánica, social media, email, etc.).
                    </li>
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Campaign:</strong> Estrategia de marketing específica o campaña publicitaria lanzada para atraer tráfico.
                    </li>
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Source:</strong> Origen del tráfico que envía visitantes al sitio web o aplicación.
                    </li>
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Medium:</strong> Canal o medio de marketing utilizado (cpc, email, etc.).
                    </li>
                </ul>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-gray-700 font-bold mb-3 uppercase text-sm tracking-wider">Campos Opcionales</h3>
                <p className="text-gray-600 text-sm mb-4 italic">
                    "Los valores de los espacios Term, Content e ID no son obligatorios."
                </p>
                <ul className="grid md:grid-cols-3 gap-4 text-sm text-gray-800">
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Term:</strong> Palabra clave o término de búsqueda utilizado.
                    </li>
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>Content:</strong> Contenido específico o variante (para A/B testing).
                    </li>
                    <li className="bg-white p-3 rounded shadow-sm">
                        <strong>ID:</strong> Identificador único asociado con una campaña específica.
                    </li>
                </ul>
            </div>

            <div className="p-4 border-l-4 border-gray-400 bg-gray-50 text-sm text-gray-700">
                <p className="font-bold mb-2">Nota sobre la Base de Datos (Configuración):</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>La pestaña "Database" (Configuración) es vital para mantener los desplegables actualizados.</li>
                    <li>Es muy importante que nuestros parámetros personalizados <strong>comiencen por una letra</strong>.</li>
                    <li>No deben contener <strong>espacios al final</strong> (esta característica desaparecerá en el futuro).</li>
                </ul>
            </div>
        </div>
      </section>

      {/* Examples Table */}
      <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <h2 className="text-2xl font-bold text-primary-500 mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Ejemplos para cada parámetro
        </h2>
        
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-primary-500 text-white uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4 rounded-tl-lg">Parámetro</th>
                        <th className="px-6 py-4">Requerido</th>
                        <th className="px-6 py-4">Ejemplo</th>
                        <th className="px-6 py-4 rounded-tr-lg">Descripción</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_id</td>
                        <td className="px-6 py-4"><span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">No</span></td>
                        <td className="px-6 py-4 font-mono">abc.123</td>
                        <td className="px-6 py-4">Se utiliza para identificar a qué campaña de anuncios hace referencia.</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_source</td>
                        <td className="px-6 py-4"><span className="bg-secondary-500 text-white px-2 py-0.5 rounded text-xs font-bold">Sí</span></td>
                        <td className="px-6 py-4 font-mono">google</td>
                        <td className="px-6 py-4">Identificar un motor de búsqueda, el nombre de un boletín informativo u otra fuente.</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_medium</td>
                        <td className="px-6 py-4"><span className="bg-secondary-500 text-white px-2 py-0.5 rounded text-xs font-bold">Sí</span></td>
                        <td className="px-6 py-4 font-mono">cpc</td>
                        <td className="px-6 py-4">Identificar un medio como el correo electrónico (email) o el costo por clic (cpc).</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_campaign</td>
                        <td className="px-6 py-4"><span className="bg-secondary-500 text-white px-2 py-0.5 rounded text-xs font-bold">Sí</span></td>
                        <td className="px-6 py-4 font-mono">venta_de_primavera</td>
                        <td className="px-6 py-4">Nombre de la campaña, producto o promoción.</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_term</td>
                        <td className="px-6 py-4"><span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">No</span></td>
                        <td className="px-6 py-4 font-mono">zapatillas+para+correr</td>
                        <td className="px-6 py-4">Se utiliza para la búsqueda de pago. Anotar palabras clave.</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-primary-700">utm_content</td>
                        <td className="px-6 py-4"><span className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded text-xs font-bold">No</span></td>
                        <td className="px-6 py-4 font-mono">logoenlace</td>
                        <td className="px-6 py-4">Se utiliza para pruebas A/B. Diferenciar anuncios o enlaces que apuntan a la misma URL.</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </section>

      {/* Links Section */}
      <section className="bg-gray-900 text-white p-8 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
            <LinkIcon className="w-5 h-5 text-secondary-500" />
            Enlaces de interés
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
            <a 
                href="https://support.google.com/analytics/answer/9397590?hl=es&ref_topic=9422043" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 hover:border-secondary-500"
            >
                <LinkIcon className="w-4 h-4 mt-1 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">Campaign URL Builder (Google Support)</span>
            </a>
            <a 
                href="https://support.google.com/analytics/answer/9397590?hl=es&ref_topic=9422043" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 hover:border-secondary-500"
            >
                <LinkIcon className="w-4 h-4 mt-1 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">Acerca de Atribución</span>
            </a>
            <a 
                href="https://support.google.com/analytics/answer/9756891?hl=es" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 hover:border-secondary-500"
            >
                <LinkIcon className="w-4 h-4 mt-1 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">[GA4] Grupo de canales predeterminado</span>
            </a>
            <a 
                href="https://support.google.com/analytics/answer/1033863" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 hover:border-secondary-500"
            >
                <LinkIcon className="w-4 h-4 mt-1 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">Recoger datos de campañas con URL personalizadas</span>
            </a>
             <a 
                href="https://support.google.com/analytics/answer/1037445?hl=es" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 hover:border-secondary-500"
            >
                <LinkIcon className="w-4 h-4 mt-1 text-secondary-400 flex-shrink-0" />
                <span className="text-sm">Prácticas recomendadas para recoger datos</span>
            </a>
        </div>
      </section>
    </div>
  );
};

export default Guide;