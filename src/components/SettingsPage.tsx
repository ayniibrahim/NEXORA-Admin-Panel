import React, { useState } from 'react';
import { 
  User, 
  Globe, 
  Bell, 
  Lock, 
  Check, 
  Camera, 
  Shield, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { SettingsState } from '../types';

interface SettingsPageProps {
  settings: SettingsState;
  onUpdateSettings: (newSettings: SettingsState) => void;
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onUpdateSettings,
  onShowToast
}) => {
  const [activeSection, setActiveSection] = useState<'profile' | 'account' | 'notifications' | 'security'>('profile');
  const [formData, setFormData] = useState<SettingsState>(settings);
  const [savingProfile, setSavingProfile] = useState(false);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordUpdating, setPasswordUpdating] = useState(false);

  const navItems = [
    { id: 'profile' as const, label: 'Profile Settings' },
    { id: 'account' as const, label: 'Account Details' },
    { id: 'notifications' as const, label: 'Notifications' },
    { id: 'security' as const, label: 'Security' }
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setTimeout(() => {
      onUpdateSettings(formData);
      setSavingProfile(false);
      onShowToast('Profile settings saved successfully!');
    }, 400);
  };

  const handleAvatarChange = () => {
    const avatars = [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
    ];
    const nextAvatar = avatars[(avatars.indexOf(formData.avatar) + 1) % avatars.length];
    const updated = { ...formData, avatar: nextAvatar };
    setFormData(updated);
    onUpdateSettings(updated);
    onShowToast('Avatar updated!');
  };

  const handleToggle = (key: 'emailNotifications' | 'pushNotifications') => {
    const updated = { ...formData, [key]: !formData[key] };
    setFormData(updated);
    onUpdateSettings(updated);
    onShowToast(`${key === 'emailNotifications' ? 'Email' : 'Push'} notifications ${updated[key] ? 'enabled' : 'disabled'}`);
  };

  const handleToggle2FA = () => {
    const updated = { ...formData, twoFactorEnabled: !formData.twoFactorEnabled };
    setFormData(updated);
    onUpdateSettings(updated);
    onShowToast(updated.twoFactorEnabled ? 'Two-Factor Authentication Enabled!' : 'Two-Factor Authentication Disabled');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      onShowToast('Please provide current and new password', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('New passwords do not match!', 'error');
      return;
    }
    setPasswordUpdating(true);
    setTimeout(() => {
      setPasswordUpdating(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onShowToast('Password updated successfully!');
    }, 500);
  };

  const scrollToSection = (id: 'profile' | 'account' | 'notifications' | 'security') => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Settings Header */}
      <header>
        <h2 className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
          Settings
        </h2>
        <p className="text-sm text-slate-500 mt-1 font-normal">
          Manage your account preferences, notifications, and security configurations.
        </p>
      </header>

      {/* Main Settings Body */}
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 pt-2">
        {/* Left Side Navigation Tabs (Sticky) */}
        <aside className="w-full lg:w-60 flex-shrink-0">
          <nav className="sticky top-24 bg-white rounded-3xl border border-slate-200 p-2 shadow-2xs space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 shadow-2xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Settings Cards Stack */}
        <div className="flex-1 space-y-6 sm:space-y-8">
          {/* 1. Profile Settings Section */}
          <section
            id="profile"
            className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 scroll-mt-24"
          >
            <h3 className="font-bold text-lg text-slate-900 pb-4 border-b border-slate-100 mb-6">
              Profile Settings
            </h3>

            {/* Avatar Row */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-8">
              <div className="relative group">
                <img
                  src={formData.avatar}
                  alt="Avatar"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-4 border-slate-100 shadow-sm"
                />
                <button
                  type="button"
                  onClick={handleAvatarChange}
                  className="absolute bottom-0 right-0 p-2 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-transform active:scale-90 shadow-md cursor-pointer"
                  title="Change picture"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-center sm:text-left">
                <button
                  type="button"
                  onClick={handleAvatarChange}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-xs cursor-pointer"
                >
                  Change Avatar
                </button>
                <p className="text-xs text-slate-400 font-mono mt-2">
                  JPG, GIF or PNG. Max size of 800K
                </p>
              </div>
            </div>

            {/* Profile Form */}
            <form onSubmit={handleProfileSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  {savingProfile ? (
                    <span>Saving...</span>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* 2. Account Details Section */}
          <section
            id="account"
            className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 scroll-mt-24"
          >
            <h3 className="font-bold text-lg text-slate-900 pb-4 border-b border-slate-100 mb-6">
              Account Details
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Timezone
                </label>
                <select
                  value={formData.timezone}
                  onChange={(e) => {
                    const updated = { ...formData, timezone: e.target.value };
                    setFormData(updated);
                    onUpdateSettings(updated);
                    onShowToast('Timezone preference updated');
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all cursor-pointer"
                >
                  <option>(GMT-08:00) Pacific Time</option>
                  <option>(GMT-05:00) Eastern Time</option>
                  <option>(GMT+00:00) London</option>
                  <option>(GMT+01:00) Paris / Berlin</option>
                  <option>(GMT+09:00) Tokyo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Language
                </label>
                <select
                  value={formData.language}
                  onChange={(e) => {
                    const updated = { ...formData, language: e.target.value };
                    setFormData(updated);
                    onUpdateSettings(updated);
                    onShowToast('Language preference updated');
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all cursor-pointer"
                >
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                  <option>Japanese</option>
                </select>
              </div>
            </div>
          </section>

          {/* 3. Notifications Section */}
          <section
            id="notifications"
            className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 scroll-mt-24"
          >
            <h3 className="font-bold text-lg text-slate-900 pb-4 border-b border-slate-100 mb-6">
              Notifications
            </h3>

            <div className="space-y-4">
              {/* Email Notifications Toggle */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    Email Notifications
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Receive daily summaries and critical alerts via email.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggle('emailNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 cursor-pointer ${
                    formData.emailNotifications ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                  aria-label="Toggle Email Notifications"
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      formData.emailNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Push Notifications Toggle */}
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    Push Notifications
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Get real-time alerts on your connected devices.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggle('pushNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 cursor-pointer ${
                    formData.pushNotifications ? 'bg-indigo-600' : 'bg-slate-300'
                  }`}
                  aria-label="Toggle Push Notifications"
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      formData.pushNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </section>

          {/* 4. Security Section */}
          <section
            id="security"
            className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 scroll-mt-24"
          >
            <h3 className="font-bold text-lg text-slate-900 pb-4 border-b border-slate-100 mb-6">
              Security
            </h3>

            {/* 2FA Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-200 rounded-2xl mb-8 bg-slate-50 gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    Two-Factor Authentication
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {formData.twoFactorEnabled
                      ? '2FA is active and safeguarding your credentials.'
                      : 'Add an extra layer of security to your account.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleToggle2FA}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  formData.twoFactorEnabled
                    ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                }`}
              >
                {formData.twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
              </button>
            </div>

            {/* Change Password Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <h4 className="font-bold text-sm text-slate-900 mb-3">
                Change Password
              </h4>

              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
              />

              <input
                type="password"
                placeholder="Confirm New Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all"
              />

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={passwordUpdating}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
                >
                  {passwordUpdating ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
};
