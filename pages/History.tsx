import React from 'react';
import * as XLSX from 'xlsx';
import { UTMEntry } from '../types';
import { Download, Search, FileSpreadsheet, PieChart, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface HistoryProps {
  data: UTMEntry[];
}

const History: React.FC<HistoryProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredData = data.filter(item => 
    item.campaign.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.full_url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Historial UTM");
    XLSX.writeFile(workbook, `utm_historial_${new Date().toISOString().slice(0,10)}.xlsx`);
  };

  // Prepare data for chart
  const sourceStats = React.useMemo(() => {
    const counts: Record<string, number> = {};
    data.forEach(item => {
        counts[item.source] = (counts[item.source] || 0) + 1;
    });
    return Object.entries(counts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5
  }, [data]);

  // Brand colors for charts: Classy Blue to Dynamic Pink gradient effect manually
  const BAR_COLORS = ['#073763', '#062d52', '#f0076f', '#c00659', '#7f7f7f'];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      
      {/* Header & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Historial de Campañas</h2>
            <p className="text-gray-500 mb-6">Registro completo de todas las URLs generadas por el equipo.</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                        type="text" 
                        placeholder="Buscar por campaña, source o URL..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-primary-900 text-white placeholder-gray-400 pl-10 pr-4 py-2 border border-primary-700 rounded-lg focus:ring-2 focus:ring-secondary-500 outline-none"
                    />
                </div>
                <button 
                    onClick={downloadExcel} 
                    className="flex items-center justify-center gap-2 bg-primary-600 text-white px-5 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm font-medium"
                >
                    <FileSpreadsheet className="w-5 h-5" />
                    Exportar Excel
                </button>
            </div>
        </div>

        {/* Mini Analytics Dashboard */}
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2 text-xs uppercase tracking-widest">
                <TrendingUp className="w-4 h-4 text-secondary-500" /> Top Sources
            </h3>
            <div className="flex-1 w-full h-40">
                {sourceStats.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sourceStats} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f2f2f2" />
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" width={60} tick={{fontSize: 11, fill: '#525252'}} />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: '#073763', color: '#fff' }}
                                cursor={{fill: '#f9f9f9'}}
                                itemStyle={{color: '#fff'}}
                            />
                            <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={20}>
                                {sourceStats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-400 text-sm italic bg-gray-50 rounded-lg">
                        Sin datos suficientes
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200 font-bold tracking-wider">
                <tr>
                <th className="px-6 py-4">Fecha</th>
                <th className="px-6 py-4">Source / Medium</th>
                <th className="px-6 py-4">Campaign</th>
                <th className="px-6 py-4">URL Generada</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {filteredData.length === 0 ? (
                <tr>
                    <td colSpan={4} className="text-center py-12 text-gray-400">
                        {searchTerm ? "No se encontraron resultados" : "Aún no hay historial"}
                    </td>
                </tr>
                ) : (
                filteredData.map((row, index) => (
                    <tr key={index} className="bg-white hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 font-mono text-xs">
                        {new Date(row.date).toLocaleDateString()} <br/>
                        <span className="text-gray-400">{new Date(row.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex flex-col">
                            <span className="font-bold text-gray-800">{row.source}</span>
                            <span className="text-xs text-gray-500">{row.medium}</span>
                        </div>
                    </td>
                    <td className="px-6 py-4">
                        <span className="bg-primary-50 text-primary-700 px-2.5 py-1 rounded-md text-xs font-bold border border-primary-100">
                            {row.campaign}
                        </span>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                        <div className="truncate text-gray-600 font-mono text-xs" title={row.full_url}>
                            {row.full_url}
                        </div>
                    </td>
                    </tr>
                ))
                )}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default History;