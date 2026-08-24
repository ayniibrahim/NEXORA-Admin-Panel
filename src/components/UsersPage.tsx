import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  Edit, 
  Trash2, 
  ShieldCheck, 
  UserX, 
  CheckCircle,
  UserCheck
} from 'lucide-react';
import { User } from '../types';

interface UsersPageProps {
  users: User[];
  searchQuery: string;
  onAddUser: () => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
  onToggleUserStatus: (id: string) => void;
}

export const UsersPage: React.FC<UsersPageProps> = ({
  users,
  searchQuery,
  onAddUser,
  onEditUser,
  onDeleteUser,
  onToggleUserStatus
}) => {
  const [internalSearch, setInternalSearch] = useState('');
  const [activeTab, setActiveTab] = useState<'All Users' | 'Admins' | 'Active'>('All Users');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [activeMenuUserId, setActiveMenuUserId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const combinedSearch = searchQuery || internalSearch;

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchSearch =
        user.name.toLowerCase().includes(combinedSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(combinedSearch.toLowerCase()) ||
        user.role.toLowerCase().includes(combinedSearch.toLowerCase());

      let matchTab = true;
      if (activeTab === 'Admins') {
        matchTab = user.role === 'Admin';
      } else if (activeTab === 'Active') {
        matchTab = user.status === 'Active';
      }

      let matchRole = true;
      if (roleFilter !== 'All') {
        matchRole = user.role === roleFilter;
      }

      return matchSearch && matchTab && matchRole;
    });
  }, [users, combinedSearch, activeTab, roleFilter]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Users Management
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-normal">
            Manage your team members, permissions, and security roles.
          </p>
        </div>

        <button
          onClick={onAddUser}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-98 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add User</span>
        </button>
      </div>

      {/* Filter Card Bar */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* Inner Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={internalSearch}
              onChange={(e) => {
                setInternalSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600 transition-all text-slate-800"
            />
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

          {/* Role Filter Select */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl px-3 py-2 border border-slate-200 focus:ring-1 focus:ring-indigo-600 outline-none cursor-pointer"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Pill Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {(['All Users', 'Admins', 'Active'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <UserX className="w-8 h-8 text-slate-400" />
                      <p className="font-bold text-sm text-slate-900">No users found</p>
                      <p className="text-xs text-slate-400">
                        Try adjusting your search criteria or filter tab.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-50/80 transition-colors relative group"
                  >
                    {/* User info cell: Avatar + Name + Email */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-10 h-10 rounded-2xl object-cover border border-slate-200 shadow-2xs flex-shrink-0"
                        />
                        <div>
                          <div className="font-bold text-slate-900 text-sm">
                            {user.name}
                          </div>
                          <div className="text-slate-400 text-xs mt-0.5">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span className="font-medium text-sm text-slate-700">
                        {user.role}
                      </span>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4">
                      {user.status === 'Active' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                          Inactive
                        </span>
                      )}
                    </td>

                    {/* Date Joined */}
                    <td className="px-6 py-4 text-slate-500 text-sm font-normal">
                      {user.dateJoined}
                    </td>

                    {/* Actions Menu */}
                    <td className="px-6 py-4 text-right relative">
                      <div className="inline-block text-left">
                        <button
                          onClick={() =>
                            setActiveMenuUserId(activeMenuUserId === user.id ? null : user.id)
                          }
                          className="text-slate-400 hover:text-indigo-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          title="Actions"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */}
                        {activeMenuUserId === user.id && (
                          <div 
                            className="absolute right-6 mt-1 w-44 bg-white rounded-2xl border border-slate-200 shadow-lg p-1.5 z-30 animate-in fade-in duration-100 text-left"
                            onMouseLeave={() => setActiveMenuUserId(null)}
                          >
                            <button
                              onClick={() => {
                                onEditUser(user);
                                setActiveMenuUserId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Edit Details</span>
                            </button>

                            <button
                              onClick={() => {
                                onToggleUserStatus(user.id);
                                setActiveMenuUserId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                            >
                              {user.status === 'Active' ? (
                                <>
                                  <UserX className="w-3.5 h-3.5 text-amber-600" />
                                  <span>Deactivate</span>
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>Activate</span>
                                </>
                              )}
                            </button>

                            <div className="border-t border-slate-100 my-1"></div>

                            <button
                              onClick={() => {
                                onDeleteUser(user.id);
                                setActiveMenuUserId(null);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete User</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between bg-white gap-3">
          <span className="text-xs text-slate-400">
            Showing {filteredUsers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} results
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === i + 1
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
