import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  Settings, 
  LogOut,
  X
} from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onLogoutClick: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  onLogoutClick
}) => {
  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-[18px] h-[18px]" /> },
    { id: 'products', label: 'Products', icon: <Package className="w-[18px] h-[18px]" /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart className="w-[18px] h-[18px]" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-[18px] h-[18px]" /> }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 md:hidden transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed left-0 top-0 h-full w-[240px] z-50 bg-slate-900 flex flex-col transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 flex items-center justify-between border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/30 flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <div>
              <span className="text-white font-extrabold text-lg tracking-tight block leading-none">NEXORA</span>
              <span className="text-indigo-400 text-[10px] uppercase font-bold tracking-wider block mt-1">Admin Panel</span>
            </div>
          </div>
          <button 
            onClick={onCloseMobile}
            className="md:hidden p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Close Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 mt-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150 text-left ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-400 font-semibold text-sm'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white font-medium text-sm'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Storage Widget & Footer Actions */}
        <div className="p-4 mt-auto">
          <div className="bg-slate-800 rounded-2xl p-4">
            <div className="text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-2">Storage</div>
            <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div className="bg-indigo-500 w-[72%] h-full"></div>
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-medium">
              <span className="text-slate-300">128 GB used</span>
              <span className="text-slate-500">72%</span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between px-1 pt-2">
            <button
              onClick={() => {
                onNavigate('settings');
                onCloseMobile();
              }}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer py-1"
            >
              Account
            </button>
            <button
              onClick={() => {
                onCloseMobile();
                onLogoutClick();
              }}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-rose-400 transition-colors cursor-pointer py-1 px-2 rounded-lg hover:bg-slate-800"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

