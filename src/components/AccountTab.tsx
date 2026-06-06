
import  { useState } from 'react';
import type{ Profile } from '../types';
import { 
  Building, 
  Clock, 
  TrendingUp, 
  HelpCircle, 
  ChevronRight, 
  Trash2, 
  LogOut, 
  User, 
  Check, 

  Edit2
} from 'lucide-react';

interface AccountTabProps {
  profile: Profile;
  onUpdateProfile: (updated: Profile) => void;
  onSelectSubscreen: (subscreen: 'hours' | 'revenue' | 'info' | null) => void;
  onNavigateTab: (tab: 'home' | 'orders' | 'account') => void;
  onLogout: () => void;
}

export default function AccountTab({
  profile,
  onUpdateProfile,
  onSelectSubscreen,
  onNavigateTab,
  onLogout,
}: AccountTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editUsername, setEditUsername] = useState(profile.username);
  const [editPhone, setEditPhone] = useState(profile.phone);

  const handleSaveProfile = () => {
    onUpdateProfile({
      name: editName,
      username: editUsername,
      phone: editPhone,
      avatar: editName.charAt(0).toUpperCase() || 'L',
    });
    setIsEditing(false);
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Building className="w-5 h-5 text-maroon" />,
      action: () => onNavigateTab('home'),
    },
    {
      id: 'hours',
      label: 'Opening hours',
      icon: <Clock className="w-5 h-5 text-maroon" />,
      action: () => onSelectSubscreen('hours'),
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: <User className="w-5 h-5 text-maroon" />, // Matches specific list icons in screenshot
      action: () => onNavigateTab('orders'),
    },
    {
      id: 'revenue',
      label: 'Revenue',
      icon: <TrendingUp className="w-5 h-5 text-maroon" />,
      action: () => onSelectSubscreen('revenue'),
    },
    {
      id: 'info',
      label: 'Know more about partner app',
      icon: <HelpCircle className="w-5 h-5 text-maroon" />,
      action: () => onSelectSubscreen('info'),
    }
  ];

  return (
    <div className="space-y-6 pb-20 animate-fadeIn" id="account-tab-wrapper">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-2" id="account-brand-header">
        <div className="w-8" />
        <div className="flex items-center space-x-2" id="brand-logo-acc">
          <div className="flex items-baseline" id="brand-logo-text-ac">
            <span className="text-2xl font-serif-logo font-black tracking-tight text-gray-900">Linkk</span>
            <span className="text-2xl font-serif-logo font-black text-red-600 block pl-0.5 animate-pulse">.</span>
          </div>
          <span className="text-[9px] text-gray-400 font-mono tracking-widest uppercase bg-gray-50 border border-gray-100 rounded-md px-1.5 py-0.5 ml-2 self-center">Partner</span>
        </div>
        <div className="w-8" />
      </div>

      {/* User Profile Card - Designed precisely like Screenshot 4 */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs flex items-center justify-between relative overflow-hidden" id="account-profile-card">
        {/* Subtle geometric pattern backdrop */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-maroon-soft rounded-full -mr-8 -mt-8 opacity-40 pointer-events-none" />

        {isEditing ? (
          <div className="space-y-3 w-full z-10" id="profile-edit-form">
            <h4 className="text-xs font-bold text-maroon uppercase tracking-wider mb-2">Edit Provider Credentials</h4>
            <div>
              <label className="text-[10px] text-gray-400 uppercase font-bold">Display Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full text-xs p-2 rounded-lg border border-gray-200 mt-0.5 focus:outline-hidden focus:border-maroon font-bold text-gray-800"
                placeholder="Full Name"
                id="edit-name-input"
              />
            </div>
            <div>
              <label className="text-[10px] text-gray-400 uppercase font-bold">Username Prefix</label>
              <input
                type="text"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
                className="w-full text-xs p-2 rounded-lg border border-gray-200 mt-0.5 focus:outline-hidden focus:border-maroon font-mono text-gray-600"
                placeholder="Username (e.g. lokesh)"
                id="edit-username-input"
              />
            </div>
            <div>
              <label className="text-[10px] text-gray-400 uppercase font-bold">Mobile Registered Number</label>
              <input
                type="text"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full text-xs p-2 rounded-lg border border-gray-200 mt-0.5 focus:outline-hidden focus:border-maroon font-mono text-gray-600"
                placeholder="Mobile number"
                id="edit-phone-input"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2" id="edit-buttons">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 text-xs text-gray-500 border border-gray-200 rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
                id="edit-cancel-btn"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-4 py-1.5 text-xs bg-maroon text-white font-bold rounded-lg cursor-pointer transition-colors hover:bg-maroon-light flex items-center gap-1"
                id="edit-save-btn"
              >
                <Check className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center space-x-4 z-10" id="profile-view">
              <div 
                className="w-14 h-14 bg-maroon-soft text-maroon border border-maroon/20 font-display font-extrabold text-lg rounded-full flex items-center justify-center shadow-xs"
                id="profile-avatar-circle"
              >
                {profile.avatar}
              </div>
              <div id="profile-view-details">
                <h3 className="text-lg font-display font-black text-maroon tracking-tight uppercase" id="profile-heading-name">
                  {profile.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium -mt-0.5 lowercase font-mono" id="profile-heading-username">
                  @{profile.username}
                </p>
                <p className="text-xs text-gray-400 font-mono tracking-tight mt-1" id="profile-heading-phone">
                  {profile.phone}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setEditName(profile.name);
                setEditUsername(profile.username);
                setEditPhone(profile.phone);
                setIsEditing(true);
              }}
              title="Edit Profile"
              className="p-2 text-maroon hover:bg-maroon-soft/82 rounded-full border border-maroon/10 cursor-pointer transition-colors"
              id="initiate-edit-profile-btn"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Navigation List - Beautiful white-card grid precisely matching Screenshot 4 list styling */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs divide-y divide-gray-50" id="nav-list-card">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={item.action}
            className="w-full py-4 px-5 text-left hover:bg-maroon-soft/30 flex items-center justify-between transition-colors cursor-pointer group"
            id={`nav-item-${item.id}`}
          >
            <div className="flex items-center space-x-4" id={`nav-left-${item.id}`}>
              <div className="bg-maroon-soft p-2.5 rounded-xl border border-maroon/5 flex items-center justify-center shrink-0" id={`nav-icon-${item.id}`}>
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-gray-800 tracking-wide font-sans group-hover:text-maroon transition-colors" id={`nav-label-${item.id}`}>
                {item.label}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-maroon transition-all transform group-hover:translate-x-0.5" id={`nav-arrow-${item.id}`} />
          </button>
        ))}
      </div>

      {/* Delete / Logout Actions exactly styled like Screenshot 4 */}
      <div className="space-y-3 pt-4" id="destructive-actions-container">
        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to delete this clinical partner account from Linkk.?")) {
              alert("Clinician account deletion request sent to provincial administrator successfully.");
            }
          }}
          className="w-full py-3 bg-white hover:bg-red-50 text-red-600 font-bold border border-red-250 hover:border-red-400 rounded-xl transition-all duration-200 text-xs text-center flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          id="delete-account-button"
        >
          <Trash2 className="w-4 h-4" />
          Delete Account
        </button>

        <button
          onClick={onLogout}
          className="w-full py-3 bg-white hover:bg-maroon-soft/60 text-maroon font-bold border border-maroon hover:border-maroon-light rounded-xl transition-all duration-200 text-xs text-center flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          id="logout-button"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      <div className="text-center pt-2" id="footer-version-tag">
        <p className="text-[10px] text-gray-400 font-mono tracking-tight flex items-center justify-center gap-1">
          <span>Linkk. Provider Hub</span> • <span>v3.4.1-Stellar</span>
        </p>
      </div>
    </div>
  );
}
