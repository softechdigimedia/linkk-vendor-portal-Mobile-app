
import { useState } from 'react';
import type{ OpeningHours } from '../types';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';

interface HoursSubscreenProps {
  hours: OpeningHours;
  onSaveHours: (updated: OpeningHours) => void;
  onBack: () => void;
}

const TIME_OPTIONS = [
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00',
  '20:00', '21:00', '22:00', '23:00', '00:00'
];

export default function HoursSubscreen({
  hours,
  onSaveHours,
  onBack,
}: HoursSubscreenProps) {
  const [openTime, setOpenTime] = useState(hours.open);
  const [closeTime, setCloseTime] = useState(hours.close);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    onSaveHours({
      open: openTime,
      close: closeTime,
    });
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onBack();
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="hours-subscreen-container">
      {/* Header exactly modeled after Screenshot 1 */}
      <div className="flex items-center space-x-3 pb-3 border-b border-gray-100" id="hours-header">
        <button
          onClick={onBack}
          className="p-1 px-1.5 text-gray-500 hover:text-maroon transition-colors hover:bg-maroon-soft rounded-full cursor-pointer"
          id="hours-back-arrow"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-sans font-bold text-gray-800" id="hours-title">
          Opening hours
        </h2>
      </div>

      {/* Main card panel matching Screenshot 1 */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xs space-y-6" id="hours-form-card">
        {/* Helper layout indicator */}
        <div className="flex items-center space-x-2.5 bg-maroon-soft text-maroon p-3 rounded-xl border border-maroon/5 text-xs font-semibold" id="hours-info-badge">
          <Clock className="w-5 h-5 shrink-0" />
          <span>Setting accurate opening times ensures automated courier delivery sync with Linkk. drivers.</span>
        </div>

        {/* Opening Time Dropdown Selection */}
        <div className="space-y-2" id="open-select-group">
          <label className="text-[13px] font-sans font-bold text-gray-700" id="open-lbl">
            Opening Time
          </label>
          <div className="relative" id="open-relative-wrapper">
            <select
              value={openTime}
              onChange={(e) => setOpenTime(e.target.value)}
              className="w-full h-13 px-4 bg-white border border-gray-200 hover:border-maroon/20 rounded-xl focus:outline-hidden focus:border-maroon focus:ring-1 focus:ring-maroon text-[15px] text-gray-700 font-medium cursor-pointer appearance-none shadow-2xs"
              id="opening-time-selector"
            >
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {/* Custom dropdown styled arrow indicator */}
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400" id="open-chevron">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Closing Time Dropdown Selection */}
        <div className="space-y-2" id="close-select-group">
          <label className="text-[13px] font-sans font-bold text-gray-700" id="close-lbl">
            Closing Time
          </label>
          <div className="relative" id="close-relative-wrapper">
            <select
              value={closeTime}
              onChange={(e) => setCloseTime(e.target.value)}
              className="w-full h-13 px-4 bg-white border border-gray-200 hover:border-maroon/20 rounded-xl focus:outline-hidden focus:border-maroon focus:ring-1 focus:ring-maroon text-[15px] text-gray-700 font-medium cursor-pointer appearance-none shadow-2xs"
              id="closing-time-selector"
            >
              {TIME_OPTIONS.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            {/* Custom dropdown styled arrow indicator */}
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400" id="close-chevron">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Save hours maroon color theme button matching user theme instructions */}
        <button
          onClick={handleSave}
          className="w-full h-12 bg-maroon hover:bg-maroon-dark text-white font-sans font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
          id="save-hours-button"
        >
          Save Hours
        </button>
      </div>

      {/* Real-time status feedback alert popup */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-maroon text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce z-50" id="hours-toast">
          <CheckCircle className="w-4 h-4 text-white" />
          Opening hours synchronized successfully!
        </div>
      )}
    </div>
  );
}
