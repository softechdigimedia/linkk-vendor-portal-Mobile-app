
import  { useState, useEffect } from 'react';
import type{ Order, Transaction, OpeningHours, Profile } from './types';
import { 
  INITIAL_PROFILE, 
  INITIAL_OPENING_HOURS, 
  INITIAL_ORDERS, 
  INITIAL_TRANSACTIONS 
} from './data';

import HomeTab from './components/HomeTab';
import OrdersTab from './components/OrdersTab';
import AccountTab from './components/AccountTab';
import HoursSubscreen from './components/HoursSubscreen';
import RevenueSubscreen from './components/RevenueSubscreen';
import InfoSubscreen from './components/InfoSubscreen';
import OnboardingFlow from './components/OnboardingFlow';

import { 
  Home, 
  ShoppingBag, 
  User,
  LogOut
} from 'lucide-react';

export default function App() {
  // Navigation state
  const [activeTab, setActiveTab] = useState<'home' | 'orders' | 'account'>('home');
  const [activeSubscreen, setActiveSubscreen] = useState<'hours' | 'revenue' | 'info' | null>(null);

  // Modal confirm states
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  // Onboarding / Registration state
  const [isRegistered, setIsRegistered] = useState<boolean>(() => {
    return localStorage.getItem('linkk_is_registered') === 'true';
  });

  // Business state
  const [profile, setProfile] = useState<Profile>(() => {
    const cached = localStorage.getItem('km_profile');
    return cached ? JSON.parse(cached) : INITIAL_PROFILE;
  });

  const [hours, setHours] = useState<OpeningHours>(() => {
    const cached = localStorage.getItem('km_hours');
    return cached ? JSON.parse(cached) : INITIAL_OPENING_HOURS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('km_orders');
    return cached ? JSON.parse(cached) : INITIAL_ORDERS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const cached = localStorage.getItem('km_transactions');
    return cached ? JSON.parse(cached) : INITIAL_TRANSACTIONS;
  });

  // Action toast state
  const [notification, setNotification] = useState<{ message: string; subtext?: string } | null>(null);
  console.log(notification);
  // Sync state with LocalStorage
  useEffect(() => {
    localStorage.setItem('km_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('km_hours', JSON.stringify(hours));
  }, [hours]);

  useEffect(() => {
    localStorage.setItem('km_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('km_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Helper: Trigger custom notification alert
  const triggerToast = (message: string, subtext?: string) => {
    setNotification({ message, subtext });
    // Play alert tick if audio API is allowed
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.connect(gain);
      gain.connect(context.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, context.currentTime); // high chime
      gain.gain.setValueAtTime(0.05, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);
      osc.start();
      osc.stop(context.currentTime + 0.3);
    } catch (e) {
      // Audio context blocked by browser gesture rules, acceptable bypass
    }
  };

  // Profile updates
  const handleUpdateProfile = (updatedProfile: Profile) => {
    setProfile(updatedProfile);
    triggerToast("Credentials Updated", "Profile details refreshed on secure ledger.");
  };

  // Hour updates
  const handleSaveHours = (updatedHours: OpeningHours) => {
    setHours(updatedHours);
    triggerToast("Opening Hours Saved", `Active hours synchronized: ${updatedHours.open} - ${updatedHours.close}`);
  };

  // Onboarding completion
  const handleOnboardingCompleted = (newProfile: Profile, newHours: OpeningHours) => {
    setProfile(newProfile);
    setHours(newHours);
    setIsRegistered(true);
    triggerToast("Registration Activated", `Welcome on board, ${newProfile.name}!`);
  };

  // Session termination
  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = () => {
    localStorage.removeItem('linkk_is_registered');
    setIsRegistered(false);
    setActiveTab('home');
    setActiveSubscreen(null);
    setShowLogoutModal(false);
    triggerToast("Logged Out Successfully", "Your secure session has been terminated.");
  };

  // Order workflow state changes
  const handleUpdateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => {
      const updated = prevOrders.map(order => {
        if (order.id === orderId) {
          return { ...order, status: newStatus };
        }
        return order;
      });

      // Find the specific modified order for feedback/revenue logs
      const changedOrder = updated.find(o => o.id === orderId);
      if (changedOrder) {
        if (newStatus === 'ACCEPTED') {
          triggerToast("Order Accepted Successfully", `Preparing items for ${changedOrder.username}.`);
        } else if (newStatus === 'READY') {
          triggerToast("Order Ready for Courier", `Assigned to regional Linkk. driver.`);
        } else if (newStatus === 'DELIVERED') {
          triggerToast("Shipment Complete!", `Settlement of ₹${changedOrder.price.toFixed(2)} added to Ledger.`);
          
          // Inject a successful Transaction as well!
          const newTxn: Transaction = {
            id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
            username: changedOrder.username,
            amount: changedOrder.price,
            status: 'Paid',
            paidAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
          };
          setTransactions(prevTxns => [newTxn, ...prevTxns]);
        } else if (newStatus === 'CANCELLED') {
          triggerToast("Order Cancelled", `Status flagged: Refund / Return processed.`);
        }
      }
      return updated;
    });
  };

  // Simulated New Order Spawner Engine
  const handleSimulateIncomingOrder = () => {
    const PATIENT_NAMES = [
      'Devendra Kumar', 'Pooja Hegde', 'Meenakshi Iyer', 
      'Ganesh Hegde', 'Sunita Deshmukh', 'Kabir Kapur'
    ];
    
    const CUSTOMER_ADDRESSES = [
      'Flat 202, Royal Residency, Indiranagar',
      'Lane 4, Near Apollo Pharmacy, Koramangala Sec 3',
      '44, Classic Meadows, Jayanagar 4th Block',
      'Apt B-11, Shanti Niketan, Silk Board Metro',
      'Plaza Apartments, Brigade Road, MG Area'
    ];

    const MEDICINE_PACKS = [
      { name: 'Cardio Care Pack', items: ['Amlodipine 5mg (x30)', 'Atorvastatin 10mg (x15)'], price: 380.00 },
      { name: 'Pediatric Cough Elixir', items: ['Ambroxol Syrup 60ml (x1)', 'Paracetamol Drops (x1)'], price: 145.50 },
      { name: 'First Aid Bundle', items: ['Betadine 50ml (x1)', 'Sterile Gauze Roll (x5)', 'Band-aid strip (x10)'], price: 185.00 },
      { name: 'Chronic Diabetes Refill', items: ['Glimepiride 2mg (x28)', 'Metformin (x50)'], price: 540.00 },
      { name: 'General Immunity Pack', items: ['Multivitamin + Zinc (x60)', 'Vitamin C standard chew (x30)'], price: 290.00 }
    ];

    const randomName = PATIENT_NAMES[Math.floor(Math.random() * PATIENT_NAMES.length)];
    const randomAddress = CUSTOMER_ADDRESSES[Math.floor(Math.random() * CUSTOMER_ADDRESSES.length)];
    const randomMedPair = MEDICINE_PACKS[Math.floor(Math.random() * MEDICINE_PACKS.length)];
    const randomId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    const newGeneratedOrder: Order = {
      id: randomId,
      username: randomName,
      avatar: randomName.charAt(0).toUpperCase(),
      status: 'NEW',
      price: randomMedPair.price,
      medicine: randomMedPair.name,
      address: randomAddress,
      phone: `+91${Math.floor(9000000000 + Math.random() * 1000000000)}`,
      email: `${randomName.toLowerCase().replace(' ', '.')}@example.com`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      items: randomMedPair.items
    };

    setOrders(prevOrders => [newGeneratedOrder, ...prevOrders]);
    setActiveTab('orders');
    setActiveSubscreen(null); // Return to main tab to view
    triggerToast("🚨 New Pharmacy Request!", `${randomName} requested ${randomMedPair.name} (Value: ₹${randomMedPair.price})`);
  };


  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-800 flex flex-col justify-center items-center py-6 px-4 md:px-0 font-sans tracking-normal" id="app-viewport">
      
     

      {/* Main Responsive Mobile Frame Layout Enclosure */}
      <div className="w-full max-w-md bg-white min-h-[750px] flex flex-col rounded-3xl overflow-hidden shadow-2xl relative border-4 border-neutral-950 focus-within:ring-2 focus-within:ring-maroon" id="physical-mobile-mock-frame">
        
        {!isRegistered ? (
          <div className="flex-1 overflow-y-auto px-5 pt-4 bg-white flex flex-col" id="onboarding-scrollable">
            <OnboardingFlow onCompleted={handleOnboardingCompleted} />
          </div>
        ) : (
          <>
            {/* Content Container (Scrollable) */}
            <div className="flex-1 overflow-y-auto px-5 pt-4 bg-white" id="main-content-scrollable">
              {/* Subscreen overrides activeTab if active */}
              {activeSubscreen === 'hours' ? (
                <HoursSubscreen 
                  hours={hours} 
                  onSaveHours={handleSaveHours} 
                  onBack={() => setActiveSubscreen(null)} 
                />
              ) : activeSubscreen === 'revenue' ? (
                <RevenueSubscreen 
                  orders={orders} 
                  onBack={() => setActiveSubscreen(null)} 
                />
              ) : activeSubscreen === 'info' ? (
                <InfoSubscreen 
                  onBack={() => setActiveSubscreen(null)} 
                />
              ) : (
                <>
                  {activeTab === 'home' && (
                    <HomeTab 
                      profile={profile} 
                      orders={orders} 
                      transactions={transactions} 
                      onSimulateOrder={handleSimulateIncomingOrder}
                      onNavigateToOrders={() => {
                        setActiveTab('orders');
                        setActiveSubscreen(null);
                      }}
                    />
                  )}

                  {activeTab === 'orders' && (
                    <OrdersTab 
                      orders={orders} 
                      onUpdateOrderStatus={handleUpdateOrderStatus}
                      onRefreshOrders={() => {
                        triggerToast("Refreshing Live Streams", "Clinical order pipeline update complete.");
                      }}
                    />
                  )}

                  {activeTab === 'account' && (
                    <AccountTab 
                      profile={profile} 
                      onUpdateProfile={handleUpdateProfile} 
                      onSelectSubscreen={(sub) => setActiveSubscreen(sub)}
                      onNavigateTab={(tab) => {
                        setActiveTab(tab);
                        setActiveSubscreen(null);
                      }}
                      onLogout={handleLogout}
                    />
                  )}
                </>
              )}
            </div>

            {/* Bottom Tab Menu - Styled meticulously like Screenshot 4 & 5 */}
            <div className="bg-white border-t border-gray-100 py-2.5 px-6 flex justify-around items-center select-none z-10" id="bottom-navigation-bar">
              <button
                onClick={() => {
                  setActiveTab('home');
                  setActiveSubscreen(null);
                }}
                className={`flex flex-col items-center space-y-1 py-1.5 transition-colors cursor-pointer w-16 relative ${
                  activeTab === 'home' && !activeSubscreen
                    ? 'text-maroon'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                id="nav-btn-home"
              >
                <Home className="w-5.5 h-5.5" />
                <span className="text-[10px] font-bold tracking-wide">Home</span>
                {activeTab === 'home' && !activeSubscreen && (
                  <span className="absolute bottom-0 w-5 h-0.5 bg-maroon rounded-full" id="active-line-home" />
                )}
              </button>

              <button
                onClick={() => {
                  setActiveTab('orders');
                  setActiveSubscreen(null);
                }}
                className={`flex flex-col items-center space-y-1 py-1.5 transition-colors cursor-pointer w-16 relative ${
                  activeTab === 'orders' && !activeSubscreen
                    ? 'text-maroon'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                id="nav-btn-orders"
              >
                <div className="relative" id="orders-basket-icon-wrapper">
                  <ShoppingBag className="w-5.5 h-5.5" />
                  {orders.filter(o => o.status === 'NEW').length > 0 && (
                    <span className="absolute -top-1 -right-1.5 bg-maroon text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white" id="orders-badge-count">
                      {orders.filter(o => o.status === 'NEW').length}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-bold tracking-wide">Orders</span>
                {activeTab === 'orders' && !activeSubscreen && (
                  <span className="absolute bottom-0 w-5 h-0.5 bg-maroon rounded-full" id="active-line-orders" />
                )}
              </button>

              <button
                onClick={() => {
                  setActiveTab('account');
                  setActiveSubscreen(null);
                }}
                className={`flex flex-col items-center space-y-1 py-1.5 transition-colors cursor-pointer w-16 relative ${
                  activeTab === 'account' || activeSubscreen
                    ? 'text-maroon'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                id="nav-btn-account"
              >
                <User className="w-5.5 h-5.5" />
                <span className="text-[10px] font-bold tracking-wide">Account</span>
                {(activeTab === 'account' || activeSubscreen) && (
                  <span className="absolute bottom-0 w-5 h-0.5 bg-maroon rounded-full" id="active-line-account" />
                )}
              </button>
            </div>
          </>
        )}

        {showLogoutModal && (
          <div className="absolute inset-0 bg-neutral-950/65 backdrop-blur-xs flex items-center justify-center p-6 z-50 animate-fadeIn" id="logout-overlay-backdrop">
            <div className="bg-white rounded-3xl p-6 w-full max-w-xs text-center shadow-2xl border border-gray-100" id="logout-confirmation-modal">
              <div className="mx-auto w-12 h-12 bg-maroon-soft text-maroon rounded-full flex items-center justify-center mb-4" id="logout-icon-accent">
                <LogOut className="w-5 h-5 text-maroon" />
              </div>
              <h3 className="text-base font-display font-black text-gray-950 uppercase tracking-tight mb-2" id="logout-modal-title">
                Confirm Sign Out?
              </h3>
              <p className="text-xs text-gray-500 font-medium leading-relaxed mb-6" id="logout-modal-desc">
                You are about to terminate your secure Linkk. Partner console session. You will need to sign in again to access live medication dispatch queues.
              </p>
              <div className="space-y-2" id="logout-modal-actions">
                <button
                  onClick={handleConfirmLogout}
                  className="w-full py-3 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-colors duration-200 text-xs uppercase tracking-wide cursor-pointer shadow-xs"
                  id="btn-confirm-logout-yes"
                >
                  Yes, Sign Out
                </button>
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold border border-gray-150 rounded-xl transition-colors duration-200 text-xs uppercase tracking-wide cursor-pointer"
                  id="btn-confirm-logout-cancel"
                >
                  Stay Connected
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
