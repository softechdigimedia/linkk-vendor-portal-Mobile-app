
import type{ Order } from '../types';
import { ArrowLeft, Landmark, DollarSign, Percent } from 'lucide-react';

interface RevenueSubscreenProps {
  orders: Order[];
  onBack: () => void;
}

export default function RevenueSubscreen({
  orders,
  onBack,
}: RevenueSubscreenProps) {
  // Filter successful sales
  const completedOrders = orders.filter(
    (order) => order.status === 'DELIVERED' || order.status === 'ACCEPTED' || order.status === 'READY'
  );

  // Compute stats dynamically
  const totalSalesVal = completedOrders.reduce((sum, order) => sum + order.price, 0);
  const commissionRate = 0.10; // 10% mutually agreed commission
  const totalCommissionVal = totalSalesVal * commissionRate;
  const totalRevenueVal = totalSalesVal - totalCommissionVal;

  return (
    <div className="space-y-6 animate-fadeIn" id="revenue-subscreen-container">
      {/* Header precisely matching Screenshot 3 */}
      <div className="flex items-center space-x-3 pb-3 border-b border-gray-100" id="revenue-header">
        <button
          onClick={onBack}
          className="p-1 px-1.5 text-gray-500 hover:text-maroon transition-colors hover:bg-maroon-soft rounded-full cursor-pointer"
          id="revenue-back-arrow"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-sans font-bold text-gray-800" id="revenue-title">
          Revenue
        </h2>
      </div>

      {/* Agreed text - Exactly matching Screenshot 3 layout */}
      <div className="text-xs text-gray-500 leading-relaxed px-1" id="revenue-policy-text">
        Your revenue from medicine sales conducted through the Linkk. platform shall be as per the mutually agreed terms and/or as specified in the duly signed agreement.
      </div>

      {/* Main calculation card - Exactly styled and aligned as per Screenshot 3 */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-2xs space-y-5" id="revenue-metrics-card">
        {/* Total Revenue */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-50" id="total-revenue-row">
          <div className="flex items-center space-x-3" id="revenue-title-side">
            <div className="bg-maroon-soft p-2 rounded-lg text-maroon" id="revenue-circle">
              <Landmark className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Total Revenue</span>
          </div>
          <span className="text-xl font-display font-extrabold text-maroon" id="total-revenue-value">
            ₹{totalRevenueVal.toFixed(2)}
          </span>
        </div>

        {/* Total Sales (medicines sold) */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-50" id="total-sales-row">
          <div className="flex items-center space-x-3" id="sales-title-side">
            <div className="bg-gray-50 p-2 rounded-lg text-gray-500" id="sales-circle">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Total Sales (medicines sold)</span>
          </div>
          <span className="text-sm font-mono font-bold text-gray-800" id="total-sales-value">
            ₹{totalSalesVal.toFixed(2)}
          </span>
        </div>

        {/* Total Commission */}
        <div className="flex items-center justify-between" id="total-commission-row">
          <div className="flex items-center space-x-3" id="commission-title-side">
            <div className="bg-red-50 p-2 rounded-lg text-red-750 text-red-800" id="commission-circle">
              <Percent className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-gray-700">Total Commission (10%)</span>
          </div>
          <span className="text-sm font-mono font-bold text-red-700" id="total-commission-value">
            - ₹{totalCommissionVal.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Visual Analytics Settle Summary */}
      <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100" id="analytics-progress-widget">
        <h4 className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-3">Live Settlement Statement</h4>
        
        <div className="space-y-3" id="st-bars">
          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1" id="p1-title flex">
              <span>Vendor Share (Net Payout)</span>
              <span className="font-bold text-maroon font-mono">90.0%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden" id="p1-track">
              <div className="bg-maroon h-full rounded-full transition-all" style={{ width: '90%' }} id="p1-progress" />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1" id="p2-title flex">
              <span>Linkk. Platform Fee</span>
              <span className="font-bold text-gray-500 font-mono">10.0%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden" id="p2-track">
              <div className="bg-gray-400 h-full rounded-full transition-all" style={{ width: '10%' }} id="p2-progress" />
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-gray-200/60 text-[10px] text-gray-400 font-medium" id="payout-hint">
          Settlement payouts are sent to provincial bank account ending in **991 every Saturday. Contact billing@linkk.co for swift-transfer invoices.
        </div>
      </div>
    </div>
  );
}
