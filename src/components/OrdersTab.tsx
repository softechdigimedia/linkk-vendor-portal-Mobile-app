
import { useState } from 'react';
import type{ Order } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Check, 
  X, 
  ArrowRight, 
  RotateCcw, 
  ShoppingBag
} from 'lucide-react';

interface OrdersTabProps {
  orders: Order[];
  onUpdateOrderStatus: (id: string, newStatus: Order['status']) => void;
  onRefreshOrders?: () => void;
}

type OrderFilter = 'NEW' | 'CURRENT' | 'PREVIOUS';

export default function OrdersTab({
  orders,
  onUpdateOrderStatus,
  onRefreshOrders,
}: OrdersTabProps) {
  const [activeFilter, setActiveFilter] = useState<OrderFilter>('NEW');

  // Filter orders based on category tabs
  const filteredOrders = orders.filter(order => {
    if (activeFilter === 'NEW') return order.status === 'NEW';
    if (activeFilter === 'CURRENT') return order.status === 'ACCEPTED' || order.status === 'READY';
    if (activeFilter === 'PREVIOUS') return order.status === 'DELIVERED' || order.status === 'CANCELLED';
    return false;
  });

  return (
    <div className="space-y-6 pb-20 animate-fadeIn" id="orders-tab-container">
      {/* Header Brand section */}
      <div className="text-center border-b border-gray-100 pb-4" id="orders-page-header">
        <h2 className="text-lg font-display font-extrabold text-maroon uppercase tracking-wide">
          Order Management
        </h2>
        <p className="text-[11px] text-gray-400 font-mono tracking-tight -mt-0.5">
          Process pharmacy logs and client shipments
        </p>
      </div>

      {/* Filter Tabs matching screenshots precisely */}
      <div className="grid grid-cols-3 gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100" id="filter-tabs-grid">
        <button
          onClick={() => setActiveFilter('NEW')}
          className={`py-2.5 px-1 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
            activeFilter === 'NEW'
              ? 'bg-maroon text-white shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60'
          }`}
          id="tab-new-orders"
        >
          <span>New Orders</span>
          <span className={`text-[9px] mt-0.5 px-1.5 py-0.2 rounded-sm font-mono ${
            activeFilter === 'NEW' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            {orders.filter(o => o.status === 'NEW').length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('CURRENT')}
          className={`py-2.5 px-1 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
            activeFilter === 'CURRENT'
              ? 'bg-maroon text-white shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60'
          }`}
          id="tab-current-orders"
        >
          <span>Current Order</span>
          <span className={`text-[9px] mt-0.5 px-1.5 py-0.2 rounded-sm font-mono ${
            activeFilter === 'CURRENT' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            {orders.filter(o => o.status === 'ACCEPTED' || o.status === 'READY').length}
          </span>
        </button>

        <button
          onClick={() => setActiveFilter('PREVIOUS')}
          className={`py-2.5 px-1 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center cursor-pointer ${
            activeFilter === 'PREVIOUS'
              ? 'bg-maroon text-white shadow-xs'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60'
          }`}
          id="tab-previous-orders"
        >
          <span>Previous Order</span>
          <span className={`text-[9px] mt-0.5 px-1.5 py-0.2 rounded-sm font-mono ${
            activeFilter === 'PREVIOUS' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
          }`}>
            {orders.filter(o => o.status === 'DELIVERED' || o.status === 'CANCELLED').length}
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between" id="customers-subhead">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">
          Customers
        </h3>
        {onRefreshOrders && (
          <button
            onClick={onRefreshOrders}
            className="text-[11px] font-semibold bg-maroon-soft text-maroon hover:bg-maroon-soft/82 border border-maroon/15 px-2.5 py-1 rounded-md flex items-center gap-1.5 transition-colors cursor-pointer"
            id="refresh-feed-button"
          >
            <RotateCcw className="w-3 h-3" />
            Refresh Feed
          </button>
        )}
      </div>

      {/* Filtered Content */}
      <div className="space-y-4" id="orders-list-block">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-gray-100 rounded-2xl flex flex-col items-center" id="empty-state-card">
            <div className="bg-maroon-soft text-maroon p-3.5 rounded-full mb-3" id="empty-state-icon">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-gray-700">No Orders found</h4>
            <p className="text-xs text-gray-400 mt-1 max-w-[200px] mx-auto">
              {activeFilter === 'NEW' && "Wait for notifications or simulate a new test customer's medicine request above."}
              {activeFilter === 'CURRENT' && "Accept a new order first to process prescription details."}
              {activeFilter === 'PREVIOUS' && "No historical dispatches completed yet."}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs relative overflow-hidden transition-all hover:border-maroon/15"
              id={`order-card-${order.id}`}
            >
              {/* Highlight ribbon for ready status */}
              {order.status === 'READY' && (
                <div className="absolute top-0 right-0 bg-cyan-700 text-white text-[9px] px-2.5 py-0.5 rounded-bl-lg font-bold tracking-wider" id={`ready-ribbon-${order.id}`}>
                  READY FOR COURIER
                </div>
              )}
              {order.status === 'ACCEPTED' && (
                <div className="absolute top-0 right-0 bg-amber-700 text-white text-[9px] px-2.5 py-0.5 rounded-bl-lg font-bold tracking-wider" id={`prep-ribbon-${order.id}`}>
                  IN PREPARATION
                </div>
              )}

              <div className="flex items-start justify-between" id={`order-card-header-${order.id}`}>
                <div className="flex items-center space-x-3.5" id={`user-avatar-group-${order.id}`}>
                  <div className="w-11 h-11 bg-maroon text-white font-display font-semibold rounded-full flex items-center justify-center text-sm shadow-xs" id={`user-avatar-${order.id}`}>
                    {order.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-gray-900" id={`user-fullname-${order.id}`}>
                      {order.username}
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-maroon tracking-wider block" id={`user-order-badge-${order.id}`}>
                      {order.status} ORDER
                    </span>
                  </div>
                </div>
                <div className="text-right" id={`pricing-group-${order.id}`}>
                  <span className="text-base font-mono font-black text-maroon" id={`user-price-${order.id}`}>
                    ₹{order.price.toFixed(2)}
                  </span>
                  <span className="block text-[9px] text-gray-400 font-mono" id={`user-time-${order.id}`}>
                    {order.createdAt.split(' ')[1]}
                  </span>
                </div>
              </div>

              {/* Order Specifics */}
              <div className="mt-4 pt-3.5 border-t border-gray-50 space-y-2.5 text-xs text-gray-600" id={`order-subdetails-${order.id}`}>
                <div className="flex items-start space-x-2" id={`addr-item-${order.id}`}>
                  <MapPin className="w-4 h-4 text-maroon/60 shrink-0 mt-0.5" />
                  <span id={`addr-text-${order.id}`}>{order.address}</span>
                </div>
                <div className="flex items-center space-x-2" id={`phone-item-${order.id}`}>
                  <Phone className="w-4 h-4 text-maroon/60 shrink-0" />
                  <span className="font-mono" id={`phone-text-${order.id}`}>{order.phone}</span>
                </div>
                <div className="flex items-center space-x-2" id={`email-item-${order.id}`}>
                  <Mail className="w-4 h-4 text-maroon/60 shrink-0" />
                  <span className="font-mono text-gray-500" id={`email-text-${order.id}`}>{order.email}</span>
                </div>
              </div>

              {/* Medicines Ordered Chips list */}
              <div className="mt-4 bg-maroon-soft border border-maroon/10 rounded-xl p-3" id={`items-details-${order.id}`}>
                <div className="text-[10px] uppercase font-bold text-maroon tracking-wider mb-1.5" id={`items-heading-${order.id}`}>
                  Prescribed Medicines
                </div>
                <ul className="space-y-1" id={`items-ul-${order.id}`}>
                  {order.items.map((item, index) => (
                    <li key={index} className="text-xs text-gray-700 flex justify-between font-mono" id={`items-li-${order.id}-${index}`}>
                      <span>• {item.split('(')[0]}</span>
                      <span className="text-maroon font-bold text-[10px]">{item.includes('(') ? '(' + item.split('(')[1] : ''}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live Interactive Action Controls */}
              <div className="mt-4.5 pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5" id={`action-controls-${order.id}`}>
                {order.status === 'NEW' && (
                  <>
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'CANCELLED')}
                      className="px-3 py-2 bg-gray-50 text-gray-500 hover:bg-gray-100/80 border border-gray-200 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      id={`decline-btn-${order.id}`}
                    >
                      <X className="w-3.5 h-3.5" />
                      Decline
                    </button>
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'ACCEPTED')}
                      className="px-4.5 py-2 bg-maroon text-white hover:bg-maroon-light shadow-xs text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      id={`accept-btn-${order.id}`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      Accept Order
                    </button>
                  </>
                )}

                {order.status === 'ACCEPTED' && (
                  <>
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'CANCELLED')}
                      className="px-3 py-2 bg-gray-50 text-gray-500 hover:bg-gray-100/80 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      id={`cancel-btn-${order.id}`}
                    >
                      Cancel Path
                    </button>
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'READY')}
                      className="px-4.5 py-2 bg-cyan-850 hover:bg-cyan-800 text-white bg-teal-800 hover:bg-teal-900 shadow-xs text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                      id={`ready-btn-${order.id}`}
                    >
                      Prepare Done
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                {order.status === 'READY' && (
                  <>
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, 'DELIVERED')}
                      className="w-full py-2.5 bg-green-700 hover:bg-green-800 text-white shadow-xs text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer animate-pulse"
                      id={`deliver-btn-${order.id}`}
                    >
                      <Check className="w-4 h-4" />
                      Complete Delivery (₹{order.price.toFixed(2)})
                    </button>
                  </>
                )}

                {order.status === 'DELIVERED' && (
                  <span className="text-[11px] font-bold text-green-700 flex items-center gap-1 bg-green-50 px-2.5 py-1 rounded-full" id={`delim-stamp-${order.id}`}>
                    <Check className="w-3.5 h-3.5" /> Successfully Dispatched & Settled
                  </span>
                )}

                {order.status === 'CANCELLED' && (
                  <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1 bg-gray-50 px-2.5 py-1 rounded-full" id={`cancel-stamp-${order.id}`}>
                    <X className="w-3.5 h-3.5" /> Order Cancelled
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
