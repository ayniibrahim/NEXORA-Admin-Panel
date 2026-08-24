import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  ArrowUpDown, 
  Check, 
  X, 
  DollarSign, 
  Eye,
  FileText
} from 'lucide-react';
import { Order } from '../types';

interface OrdersPageProps {
  orders: Order[];
  searchQuery: string;
  onNewOrder: () => void;
  onViewOrderDetails: (order: Order) => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({
  orders,
  searchQuery,
  onNewOrder,
  onViewOrderDetails
}) => {
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);
  const [paymentFilter, setPaymentFilter] = useState<'All' | 'Success' | 'Failed' | 'Pending'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Delivered' | 'Processing' | 'Shipped' | 'Cancelled'>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(false); // most recent first by default
  const itemsPerPage = 6;

  // Filtered orders
  const filteredOrders = useMemo(() => {
    return orders
      .filter((ord) => {
        const matchesSearch =
          ord.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ord.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ord.product.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPayment = paymentFilter === 'All' || ord.payment === paymentFilter;
        const matchesStatus = statusFilter === 'All' || ord.status === statusFilter;
        return matchesSearch && matchesPayment && matchesStatus;
      })
      .sort((a, b) => {
        return sortAsc ? a.amount - b.amount : b.amount - a.amount;
      });
  }, [orders, searchQuery, paymentFilter, statusFilter, sortAsc]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage) || 1;
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Orders
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-normal">
            Track transaction histories, fulfillments, and customer invoices.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Filter Trigger */}
          <div className="relative">
            <button
              onClick={() => setFilterMenuOpen(!filterMenuOpen)}
              className={`flex items-center gap-1.5 px-4 py-2.5 bg-white border rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-2xs cursor-pointer ${
                paymentFilter !== 'All' || statusFilter !== 'All'
                  ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filter</span>
              {(paymentFilter !== 'All' || statusFilter !== 'All') && (
                <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              )}
            </button>

            {/* Filter Dropdown Popover */}
            {filterMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-40 animate-in fade-in zoom-in-95 duration-150">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-3">
                  <h4 className="font-bold text-xs text-slate-900">Filter Orders</h4>
                  <button
                    onClick={() => {
                      setPaymentFilter('All');
                      setStatusFilter('All');
                    }}
                    className="text-[11px] text-indigo-600 hover:underline font-semibold cursor-pointer"
                  >
                    Reset
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Payment Status
                    </label>
                    <select
                      value={paymentFilter}
                      onChange={(e) => setPaymentFilter(e.target.value as any)}
                      className="w-full bg-slate-50 text-slate-700 text-xs font-medium rounded-xl p-2 border border-slate-200 focus:ring-1 focus:ring-indigo-600 outline-none cursor-pointer"
                    >
                      <option value="All">All Payments</option>
                      <option value="Success">Success</option>
                      <option value="Pending">Pending</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Fulfillment Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as any)}
                      className="w-full bg-slate-50 text-slate-700 text-xs font-medium rounded-xl p-2 border border-slate-200 focus:ring-1 focus:ring-indigo-600 outline-none cursor-pointer"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => setFilterMenuOpen(false)}
                  className="w-full mt-4 bg-indigo-600 text-white py-2 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            )}
          </div>

          {/* New Order Button */}
          <button
            onClick={onNewOrder}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-98 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Order</span>
          </button>
        </div>
      </div>

      {/* Orders Table Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs font-semibold uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 whitespace-nowrap">Order ID</th>
                <th className="px-6 py-4 whitespace-nowrap">Customer Name</th>
                <th className="px-6 py-4 whitespace-nowrap">Product</th>
                <th 
                  onClick={() => setSortAsc(!sortAsc)}
                  className="px-6 py-4 whitespace-nowrap cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Amount</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="px-6 py-4 whitespace-nowrap">Date</th>
                <th className="px-6 py-4 whitespace-nowrap">Payment</th>
                <th className="px-6 py-4 whitespace-nowrap">Status</th>
                <th className="px-6 py-4 whitespace-nowrap text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-normal text-slate-900">
              {paginatedOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FileText className="w-8 h-8 text-slate-400" />
                      <p className="font-bold text-sm text-slate-900">No orders found</p>
                      <p className="text-xs text-slate-400">
                        Try resetting your search query or status filter.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                    onClick={() => onViewOrderDetails(order)}
                  >
                    {/* Order ID */}
                    <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900 whitespace-nowrap">
                      {order.orderNumber}
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                      {order.customerName}
                    </td>

                    {/* Product */}
                    <td className="px-6 py-4 text-slate-500 text-xs sm:text-sm whitespace-nowrap max-w-xs truncate">
                      {order.product}
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 font-mono text-sm font-bold text-slate-900 whitespace-nowrap">
                      ${order.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-slate-500 text-xs sm:text-sm whitespace-nowrap">
                      {order.date}
                    </td>

                    {/* Payment Status */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.payment === 'Success' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs">
                          Success
                        </span>
                      ) : order.payment === 'Pending' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold text-xs">
                          Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold text-xs">
                          Failed
                        </span>
                      )}
                    </td>

                    {/* Fulfillment Status */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {order.status === 'Delivered' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-xs">
                          Delivered
                        </span>
                      ) : order.status === 'Processing' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 font-semibold text-xs">
                          Processing
                        </span>
                      ) : order.status === 'Shipped' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 font-semibold text-xs">
                          Shipped
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold text-xs">
                          Cancelled
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewOrderDetails(order);
                        }}
                        className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>View Details</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer with Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-slate-200 bg-white gap-3">
          <span className="text-xs text-slate-400">
            Showing {filteredOrders.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
            {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} entries
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-xs border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 text-xs rounded-xl font-bold transition-colors cursor-pointer ${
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
              className="px-3 py-1 text-xs border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
