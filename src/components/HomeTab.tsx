

import type{ Order, Transaction, Profile } from '../types';
import { ShoppingBag, TrendingUp, Sparkles, Plus, CheckCircle, Layers } from 'lucide-react';

interface HomeTabProps {
  profile: Profile;
  orders: Order[];
  transactions: Transaction[];
  onSimulateOrder: () => void;
  onNavigateToOrders: () => void;
}

export default function HomeTab({
  profile,
  orders,
  transactions,
  onSimulateOrder,
  onNavigateToOrders,
}: HomeTabProps) {
  // Compute metrics
  const totalOrdersCount = orders.filter(o => o.status !== 'CANCELLED').length;
  
  // Total revenue is computed from delivered & accepted orders
  const totalRevenueSum = orders
    .filter(o => o.status === 'DELIVERED' || o.status === 'ACCEPTED' || o.status === 'READY')
    .reduce((sum, o) => sum + o.price, 0);

  // Recent 3 orders
  const recentOrders = orders.slice(0, 3);
  const paidTransactions = transactions.filter(t => t.status === 'Paid');

  return (
    <div className="space-y-6 pb-20 animate-fadeIn" id="home-tab-container">
      {/* Top Brand Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2" id="home-top-header">
        <div className="w-8" />
        <div className="flex items-center space-x-2" id="home-brand-logo">
          <div className="flex items-baseline" id="brand-logo-text">
            <span className="text-2xl font-serif-logo font-black tracking-tight text-gray-900">Linkk</span>
            <span className="text-2xl font-serif-logo font-black text-red-650 text-red-600 block pl-0.5 animate-pulse">.</span>
          </div>
          <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase bg-gray-50 border border-gray-100 rounded-md px-1.5 py-0.5 ml-2 self-center">Partner</span>
        </div>
        <button 
          onClick={onSimulateOrder}
          title="Simulate incoming order"
          className="text-maroon hover:text-maroon-light p-1.5 rounded-full hover:bg-maroon-soft transition-colors flex items-center justify-center cursor-pointer relative"
          id="simulate-order-button"
        >
          <Plus className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-maroon opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-maroon"></span>
          </span>
        </button>
      </div>

      {/* Hello Profile Greeting */}
      <div className="flex items-center justify-between px-1" id="profile-greet-container">
        <div id="greeting-wrapper">
          <span className="text-xs text-gray-500 font-medium tracking-wide flex items-center gap-1">
            Hello! <span className="animate-pulse">👋</span>
          </span>
          <h1 className="text-xl font-display font-extrabold text-maroon uppercase tracking-tight -mt-0.5" id="profile-name">
            {profile.name}
          </h1>
          <span className="text-xs text-gray-400 font-mono tracking-tight lowercase">@{profile.username}</span>
        </div>
        <div className="flex space-x-2" id="sim-control-badge">
          <button
            onClick={onSimulateOrder}
            className="text-[11px] font-medium bg-maroon-soft border border-maroon/20 hover:bg-maroon/10 text-maroon px-2.5 py-1 rounded-full flex items-center gap-1 transition-all cursor-pointer"
            id="quick-simulate-btn"
          >
            <Sparkles className="w-3 h-3" />
            Simulate Order
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 gap-4" id="home-metrics-grid">
        <div className="bg-white border border-gray-100 rounded-2xl p-4.5 shadow-xs transition-transform hover:scale-[1.01] flex flex-col justify-between" id="metric-orders-card">
          <div className="flex justify-between items-start" id="metric-orders-header">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Orders</span>
            <span className="p-1 px-1.5 text-[10px] bg-maroon-soft text-maroon font-bold rounded-md">Live</span>
          </div>
          <div className="mt-4" id="metric-orders-body">
            <span className="text-3xl font-display font-black text-gray-900" id="orders-count-text">
              {totalOrdersCount}
            </span>
            <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-0.5">
              Active partnership items
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-4.5 shadow-xs transition-transform hover:scale-[1.01] flex flex-col justify-between" id="metric-revenue-card">
          <div className="flex justify-between items-start" id="metric-revenue-header">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Revenue</span>
            <span className="p-1 px-1.5 text-[10px] bg-green-50 text-green-700 font-bold rounded-md">INR</span>
          </div>
          <div className="mt-4" id="metric-revenue-body">
            <span className="text-3xl font-display font-black text-maroon" id="revenue-amount-text">
              ₹{totalRevenueSum.toFixed(2)}
            </span>
            <p className="text-[10px] text-gray-400 mt-1">
              Delivered & Active values
            </p>
          </div>
        </div>
      </div>

      {/* Elegant Maroon Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-maroon text-white p-5 shadow-md flex items-center justify-between" id="grow-banner">
        {/* Decorative Grid Accent */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-maroon-light rounded-full blur-2xl opacity-40 pointer-events-none" />
        
        <div className="space-y-2 max-w-[65%] z-10" id="banner-text-block">
          <div className="flex items-center space-x-1.5 bg-white/10 px-2 py-0.5 rounded-full w-fit border border-white/10" id="banner-badge">
            <Sparkles className="w-3 h-3 text-red-200" />
            <span className="text-[9px] font-bold tracking-widest text-red-200 uppercase">Growth Program</span>
          </div>
          <h2 className="text-base font-display font-bold leading-tight" id="banner-title">
            We're excited to grow together
          </h2>
          <p className="text-[11px] text-red-100 opacity-90 leading-snug" id="banner-desc">
            Welcome to Linkk. Vendor Application. Accelerate your localized clinical dispatch times.
          </p>
        </div>

        {/* Visual Pharmacy Vector Shape Icon */}
        <div className="p-3 bg-white/10 rounded-2xl border border-white/20 shadow-inner mr-1 z-10" id="banner-graphic">
          <ShoppingBag className="w-10 h-10 text-white" />
        </div>
      </div>

      {/* Recent Orders Section */}
      <div className="space-y-3" id="home-recent-orders-section">
        <div className="flex items-center justify-between" id="recent-orders-header">
          <h3 className="text-sm font-display font-extrabold text-maroon uppercase tracking-wider flex items-center gap-1">
            <Layers className="w-4 h-4" />
            Recent Orders
          </h3>
          <button 
            onClick={onNavigateToOrders}
            className="text-[11px] text-maroon font-semibold hover:underline"
            id="view-all-orders-link"
          >
            View All
          </button>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs" id="recent-orders-list-wrapper">
          <div className="overflow-x-auto" id="recent-orders-table-container">
            <table className="w-full text-left border-collapse" id="recent-orders-table">
              <thead>
                <tr className="bg-maroon text-white text-[10px] uppercase font-bold tracking-wider" id="table-head-row">
                  <th className="py-2.5 px-3">Username</th>
                  <th className="py-2.5 px-3">Address</th>
                  <th className="py-2.5 px-3">Price</th>
                  <th className="py-2.5 px-3">Medicine</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs" id="table-body">
                {recentOrders.length === 0 ? (
                  <tr id="empty-orders-row">
                    <td colSpan={4} className="py-8 text-center text-gray-400 font-medium font-mono" id="empty-orders-cell">
                      No recent orders
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr 
                      key={order.id} 
                      className="hover:bg-maroon-soft/40 transition-colors"
                      id={`order-row-${order.id}`}
                    >
                      <td className="py-3 px-3 font-medium text-gray-800" id={`order-uname-${order.id}`}>
                        {order.username}
                        <span className={`block text-[8px] font-bold mt-0.5 w-fit px-1.5 py-0.2 rounded-sm ${
                          order.status === 'NEW' ? 'bg-amber-100 text-amber-800' :
                          order.status === 'ACCEPTED' ? 'bg-indigo-100 text-indigo-800' :
                          order.status === 'READY' ? 'bg-cyan-100 text-cyan-800' :
                          order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-600'
                        }`} id={`order-status-${order.id}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-500 max-w-[120px] truncate" title={order.address} id={`order-addr-${order.id}`}>
                        {order.address}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-maroon" id={`order-price-${order.id}`}>
                        ₹{order.price.toFixed(2)}
                      </td>
                      <td className="py-3 px-3 text-gray-600 italic font-mono text-[10px] max-w-[110px] truncate" id={`order-med-${order.id}`}>
                        {order.medicine}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="space-y-3" id="home-transactions-section">
        <h3 className="text-sm font-display font-extrabold text-maroon uppercase tracking-wider flex items-center gap-1" id="transactions-title">
          <TrendingUp className="w-4 h-4" />
          Transactions
        </h3>

        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs" id="transactions-list-wrapper">
          <div className="overflow-x-auto" id="transactions-table-container">
            <table className="w-full text-left border-collapse" id="transactions-table">
              <thead>
                <tr className="bg-maroon text-white text-[10px] uppercase font-bold tracking-wider" id="txt-table-head-row">
                  <th className="py-2.5 px-3">Username</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Paid At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs" id="txt-table-body">
                {paidTransactions.length === 0 ? (
                  <tr id="empty-txt-row">
                    <td colSpan={4} className="py-8 text-center text-gray-400 font-medium font-mono" id="empty-txt-cell">
                      No paid transactions yet
                    </td>
                  </tr>
                ) : (
                  paidTransactions.map((txn) => (
                    <tr 
                      key={txn.id} 
                      className="hover:bg-maroon-soft/40 transition-colors"
                      id={`txn-row-${txn.id}`}
                    >
                      <td className="py-3 px-3 font-medium text-gray-800" id={`txn-uname-${txn.id}`}>
                        {txn.username}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-green-700" id={`border-amount-${txn.id}`}>
                        ₹{txn.amount.toFixed(2)}
                      </td>
                      <td className="py-3 px-3" id={`txn-status-${txn.id}`}>
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full" id={`txn-badge-${txn.id}`}>
                          <CheckCircle className="w-2.5 h-2.5" />
                          {txn.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-400 font-mono text-[10px]" id={`txn-date-${txn.id}`}>
                        {txn.paidAt}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
