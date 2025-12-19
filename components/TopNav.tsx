
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { USER_DEFAULT } from '../constants';

interface TopNavProps {
  showLinks?: boolean;
  activeLink?: string;
}

const TopNav: React.FC<TopNavProps> = ({ showLinks = true, activeLink = "Inicio" }) => {
  const navigate = useNavigate();

  return (
    <header className="w-full flex items-center justify-between sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-[#e5e7eb] dark:border-gray-800 px-6 lg:px-10 py-3">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-8 h-8 text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-3xl">savings</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-text-main dark:text-white">Finny</h2>
      </div>
      
      <div className="flex items-center gap-4">
        {showLinks && (
          <div className="hidden md:flex items-center gap-9 mr-4">
            <Link 
              to="/" 
              className={`text-sm font-medium leading-normal transition-colors ${activeLink === 'Inicio' ? 'text-primary' : 'text-[#111418] dark:text-gray-200 hover:text-primary'}`}
            >
              Inicio
            </Link>
            <Link to="/goals" className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors">Metas</Link>
            <Link to="/budget" className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal hover:text-primary transition-colors">Presupuesto</Link>
          </div>
        )}
        <div className="flex items-center gap-4">
          <button aria-label="Notificaciones" className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-text-main dark:text-white">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button aria-label="Perfil de usuario" className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <img alt="User profile" className="w-full h-full object-cover" src={USER_DEFAULT.avatar} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
