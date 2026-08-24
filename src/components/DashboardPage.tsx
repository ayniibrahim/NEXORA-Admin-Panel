import React, { useState } from 'react';
import { 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  MoreHorizontal, 
  Download, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Page, Order, User } from '../types';
import { SALES_REVENUE_DATA, ORDERS_OVERVIEW_DATA } from '../data/mockData';

interface DashboardPageProps {
  orders: Order[];
  users: User[];
  onNavigate: (page: Page) => void;
  onDownloadReport: () => void;
  onSelectOrder: (order: Order) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  orders,
  users,
  onNavigate,
  onDownloadReport,
  onSelectOrder
}) => {
  const [hoveredSalesIndex, setHoveredSalesIndex] = useState<number | null>(null);
  const [hoveredQuarterIndex, setHoveredQuarterIndex] = useState<number | null>(null);
  const [timeRange, setTimeRange] = useState<'monthly' | 'weekly'>('monthly');
  const [reportGenerating, setReportGenerating] = useState(false);

  const recentOrders = orders.slice(0, 5);
  const recentUsers = users.slice(0, 5);

  const handleDownloadClick = () => {
    setReportGenerating(true);
    setTimeout(() => {
      setReportGenerating(false);
      onDownloadReport();
    }, 600);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {/* Card 1: Total Revenue */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">
              +14%
            </span>
          </div>
          <div className="mt-4">
            <div className="text-slate-400 text-xs font-medium">Total Revenue</div>
            <div className="text-2xl font-bold mt-1 text-slate-900 font-sans tracking-tight">
              $128,430
            </div>
          </div>
        </div>

        {/* Card 2: Active Users */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-indigo-500 text-xs font-bold bg-indigo-50 px-2 py-1 rounded-lg">
              +8%
            </span>
          </div>
          <div className="mt-4">
            <div className="text-slate-400 text-xs font-medium">Active Users</div>
            <div className="text-2xl font-bold mt-1 text-slate-900 font-sans tracking-tight">
              4,822
            </div>
          </div>
        </div>

        {/* Card 3: New Orders */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <span className="text-amber-500 text-xs font-bold bg-amber-50 px-2 py-1 rounded-lg">
              -2%
            </span>
          </div>
          <div className="mt-4">
            <div className="text-slate-400 text-xs font-medium">New Orders</div>
            <div className="text-2xl font-bold mt-1 text-slate-900 font-sans tracking-tight">
              1,152
            </div>
          </div>
        </div>

        {/* Card 4: Avg Session */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow">
          <div className="flex justify-between items-center">
            <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-rose-500 text-xs font-bold bg-rose-50 px-2 py-1 rounded-lg">
              +1.2s
            </span>
          </div>
          <div className="mt-4">
            <div className="text-slate-400 text-xs font-medium">Avg. Session</div>
            <div className="text-2xl font-bold mt-1 text-slate-900 font-sans tracking-tight">
              8m 42s
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Charts & Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Charts & Orders Table */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Revenue Forecast Chart Card */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col shadow-2xs">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-900">
                Revenue Forecast
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setTimeRange('monthly')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    timeRange === 'monthly'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setTimeRange('weekly')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    timeRange === 'weekly'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Weekly
                </button>
              </div>
            </div>

            {/* Visual Bar Chart */}
            <div className="h-52 w-full flex items-end gap-2 sm:gap-3 relative pt-8 pb-2 px-2">
              <div className="absolute left-0 bottom-0 w-full h-px bg-slate-100"></div>

              {SALES_REVENUE_DATA.map((item, idx) => {
                const isHovered = hoveredSalesIndex === idx;
                const isPeak = idx === 4; // Highlight peak month
                return (
                  <div
                    key={item.label}
                    className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
                    onMouseEnter={() => setHoveredSalesIndex(idx)}
                    onMouseLeave={() => setHoveredSalesIndex(null)}
                  >
                    {/* Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-7 z-20 bg-slate-900 text-white text-[10px] font-semibold py-1 px-2 rounded shadow-lg whitespace-nowrap animate-in fade-in zoom-in-95 duration-100">
                        ${item.revenue.toLocaleString()} ({item.orders} orders)
                      </div>
                    )}

                    <div
                      style={{ height: `${item.heightPercent}%` }}
                      className={`w-full rounded-t-xl transition-all duration-200 ${
                        isPeak
                          ? 'bg-indigo-600 hover:bg-indigo-700'
                          : isHovered
                          ? 'bg-indigo-200'
                          : 'bg-slate-100 hover:bg-indigo-100'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Day/Month Labels */}
            <div className="flex justify-between mt-3 text-[10px] font-bold text-slate-400 px-2">
              {SALES_REVENUE_DATA.map((item, idx) => (
                <span
                  key={item.label}
                  className={`text-center w-8 ${idx === 4 ? 'text-indigo-600' : ''}`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">
                Recent Transactions
              </h3>
              <button
                onClick={() => onNavigate('orders')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
                    <th className="px-6 py-3.5">Order ID</th>
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {recentOrders.map((ord) => (
                    <tr
                      key={ord.id}
                      onClick={() => onSelectOrder(ord)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-medium text-slate-900">
                        {ord.orderNumber}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {ord.customerName}
                      </td>
                      <td className="px-6 py-4">
                        {ord.payment === 'Success' || ord.status === 'Delivered' ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                            Paid
                          </span>
                        ) : ord.payment === 'Pending' || ord.status === 'Processing' ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
                            Pending
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700">
                            Failed
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 font-mono text-sm font-semibold text-slate-900 text-right">
                        ${ord.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Activity Panel & Quick Actions */}
        <div className="flex flex-col gap-6">
          {/* Recent Activity Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col shadow-2xs">
            <h3 className="font-bold text-lg text-slate-900 mb-4">
              Recent Activity
            </h3>

            <div className="space-y-4">
              {recentUsers.map((user, idx) => (
                <div
                  key={user.id}
                  onClick={() => onNavigate('users')}
                  className="flex gap-3 p-2 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group"
                >
                  <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${
                    idx === 0 ? 'bg-indigo-500' : idx === 1 ? 'bg-emerald-500' : idx === 2 ? 'bg-amber-500' : 'bg-slate-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                      {user.name}
                    </div>
                    <div className="text-xs text-slate-400 truncate">
                      {idx === 0 ? 'Logged in from San Francisco' : idx === 1 ? 'Updated API credentials' : 'Signed up to team'}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium mt-0.5 uppercase tracking-wider">
                      {idx === 0 ? '2m ago' : idx === 1 ? '15m ago' : '1h ago'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('users')}
              className="mt-6 w-full py-3 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              View All Activity
            </button>
          </div>

          {/* Quick PDF Report Card */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-xl mb-1 text-white">
                Monthly Report
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Export comprehensive summary metrics and transactional records in PDF format.
              </p>
            </div>

            <button
              onClick={handleDownloadClick}
              disabled={reportGenerating}
              className="w-full bg-indigo-600 text-white py-3 rounded-2xl font-bold text-sm hover:bg-indigo-700 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              <Download className={`w-4 h-4 ${reportGenerating ? 'animate-bounce' : ''}`} />
              <span>{reportGenerating ? 'Generating...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

