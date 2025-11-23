import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, PenTool, Database, History, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const isActive = (path: string) => {
    return location.pathname === path 
      ? "text-secondary-500 border-b-2 border-secondary-500 bg-gray-50" 
      : "text-gray-600 hover:text-primary-600 hover:bg-gray-50";
  };

  const navItems = [
    { path: '/', label: 'Guía', icon: BookOpen },
    { path: '/generator', label: 'Generador', icon: PenTool },
    { path: '/database', label: 'Configuración', icon: Database },
    { path: '/history', label: 'Historial', icon: History },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-start justify-center">
                <div className="flex items-center">
                    {/* Using the colored version of the logo for white background */}
                    <img 
                        src="https://www.makingscience.com/wp-content/uploads/2023/11/MS_Logo_Color.svg" 
                        alt="Making Science" 
                        className="h-8 md:h-10"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = document.getElementById('logo-fallback');
                            if (fallback) fallback.style.display = 'block';
                        }}
                    />
                    <span id="logo-fallback" className="hidden text-primary-500 font-bold text-xl tracking-tighter">
                        making science
                    </span>
                </div>
                <span className="text-gray-500 text-[10px] md:text-xs font-semibold tracking-[0.25em] uppercase mt-1 pl-1">
                    UTM Architect
                </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2.5 rounded-t-md text-sm font-bold transition-all duration-200 flex items-center gap-2 ${isActive(item.path)}`}
                >
                  <item.icon className={`w-4 h-4 ${location.pathname === item.path ? 'text-secondary-500' : 'text-gray-400 group-hover:text-primary-500'}`} />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-primary-500 focus:outline-none"
            >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {navItems.map((item) => (
                    <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-4 rounded-md text-base font-medium flex items-center gap-3 ${
                        location.pathname === item.path 
                        ? 'bg-primary-50 text-primary-700 border-l-4 border-secondary-500' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                    </Link>
                ))}
            </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;