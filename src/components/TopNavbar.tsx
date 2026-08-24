import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, HelpCircle, Menu, CheckCircle2, AlertCircle, X, ExternalLink, ShieldCheck } from 'lucide-react';
import { Page, AppNotification, SettingsState } from '../types';

interface TopNavbarProps {
  currentPage: Page;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenMobileMenu: () => void;
  onNavigate: (page: Page) => void;
  settings: SettingsState;
  notifications: AppNotification[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
  onLogoutClick: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  currentPage,
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onNavigate,
  settings,
  notifications,
  onMarkNotificationRead,
  onClearNotifications,
  onLogoutClick
}) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getPlaceholderText = () => {
    switch (currentPage) {
      case 'products':
        return 'Search products...';
      case 'orders':
        return 'Search orders...';
      case 'users':
        return 'Search users...';
      case 'settings':
        return 'Search settings...';
      default:
        return 'Search anything in platform...';
    }
  };

  return (
    <>
      <header className="bg-white border-b border-slate-200 fixed top-0 right-0 z-30 flex justify-between items-center w-full px-6 md:px-8 h-16 md:ml-[240px] md:w-[calc(100%-240px)]">
        {/* Left Search and Hamburger */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Open Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-72 sm:w-80">
            <Search className="w-4 h-4 text-[#64748B] mr-2 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search records..."
              className="bg-transparent border-none text-sm w-full outline-none text-slate-700 placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="text-slate-400 hover:text-slate-600 p-0.5 ml-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right Nav Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative cursor-pointer p-1.5 text-slate-600 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-3xl border border-slate-200 shadow-xl p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-900">Notifications</h4>
                    {unreadCount > 0 && (
                      <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-600 rounded-full">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {notifications.length > 0 && (
                    <button
                      onClick={onClearNotifications}
                      className="text-xs text-slate-500 hover:text-indigo-600 transition-colors font-medium"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto space-y-2 divide-y divide-slate-100">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-slate-400 py-6">No notifications</p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => onMarkNotificationRead(notif.id)}
                        className={`pt-2 pb-2 px-2 rounded-xl cursor-pointer transition-colors flex items-start gap-3 ${
                          notif.read ? 'hover:bg-slate-50' : 'bg-indigo-50/40 hover:bg-indigo-50/80'
                        }`}
                      >
                        <div className="mt-0.5">
                          {notif.type === 'order' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                          {notif.type === 'system' && <AlertCircle className="w-4 h-4 text-amber-500" />}
                          {notif.type === 'payment' && <AlertCircle className="w-4 h-4 text-rose-500" />}
                          {notif.type === 'user' && <ShieldCheck className="w-4 h-4 text-indigo-600" />}
                        </div>
                        <div className="flex-1">
                          <p className={`text-xs ${notif.read ? 'font-normal text-slate-700' : 'font-semibold text-slate-900'}`}>
                            {notif.title}
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                            {notif.message}
                          </p>
                          <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
                        </div>
                        {!notif.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 flex-shrink-0"></span>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Help Button */}
          <button
            onClick={() => setHelpModalOpen(true)}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
            aria-label="Help & Documentation"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* User Profile Chip & Menu */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-3 pl-4 sm:pl-6 border-l border-slate-200 hover:opacity-85 transition-opacity group cursor-pointer focus:outline-none"
            >
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-slate-900 leading-none">
                  {settings.firstName} {settings.lastName}
                </div>
                <div className="text-xs text-slate-400 mt-1">Administrator</div>
              </div>
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-sm">
                {settings.firstName ? settings.firstName[0] : 'A'}{settings.lastName ? settings.lastName[0] : 'R'}
              </div>
            </button>

            {/* Profile Dropdown */}
            {profileMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl border border-slate-200 shadow-xl p-3 z-50 animate-in fade-in duration-150">
                <div className="px-3 py-2 border-b border-slate-200 mb-1">
                  <p className="font-bold text-sm text-slate-900">
                    {settings.firstName} {settings.lastName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{settings.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-semibold rounded-full">
                    Super Admin
                  </span>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => {
                      onNavigate('settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors flex items-center justify-between"
                  >
                    <span>Account Settings</span>
                    <span className="text-[10px] text-slate-400">Cmd+,</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('users');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    Team Members
                  </button>

                  <button
                    onClick={() => {
                      setHelpModalOpen(true);
                      setProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-xl transition-colors flex items-center justify-between"
                  >
                    <span>Help & Guides</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </button>

                  <div className="border-t border-slate-200 my-1"></div>

                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogoutClick();
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Help Modal */}
      {helpModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#e2e8f0] shadow-2xl p-6 relative animate-in zoom-in-95 duration-150">
            <button
              onClick={() => setHelpModalOpen(false)}
              className="absolute right-4 top-4 text-[#565e74] hover:text-[#191c1e] p-1 rounded-lg hover:bg-[#eceef0]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">NEXORA Admin Documentation</h3>
                <p className="text-xs text-slate-500">Enterprise Control Suite v3.2.0</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-xs text-slate-900 mb-1">Products & Catalog</h4>
                <p className="text-xs leading-relaxed text-slate-500">
                  Add new inventory items, manage stock counts, set pricing, filter and delete products in real time.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-xs text-slate-900 mb-1">Users & Permissions</h4>
                <p className="text-xs leading-relaxed text-slate-500">
                  Manage team roles (Admin, Editor, Viewer), modify active/inactive states, and invite new members.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-xs text-slate-900 mb-1">Orders & Invoicing</h4>
                <p className="text-xs leading-relaxed text-slate-500">
                  Track customer payment statuses, generate order details, and filter transaction records.
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setHelpModalOpen(false)}
                className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer"
              >
                Got it, thanks!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
