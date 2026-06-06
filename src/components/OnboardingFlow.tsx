import React, { useState } from 'react';
import type{ Profile, OpeningHours } from '../types';
import { 
  ChevronRight, 
  ChevronLeft, 
  FileText, 
  Truck, 
  TrendingUp, 
  Sparkles, 
  Check, 
  Lock, 
  Mail, 
  Building, 
  Clock, 
  ArrowRight, 
  MapPin, 
  CreditCard,
  User,
  ShieldCheck,
  AlertCircle,
  UploadCloud,
  Trash2,
  Paperclip
} from 'lucide-react';

interface OnboardingFlowProps {
  onCompleted: (profile: Profile, hours: OpeningHours) => void;
}

export default function OnboardingFlow({ onCompleted }: OnboardingFlowProps) {
  // Navigation states
  const [flowState, setFlowState] = useState<'onboarding' | 'login' | 'register'>('onboarding');
  const [onboardingPage, setOnboardingPage] = useState<number>(0);
  const [registerStep, setRegisterStep] = useState<number>(1);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('partner@linkk.co');
  const [loginPassword, setLoginPassword] = useState('admin');
  const [loginError, setLoginError] = useState('');

  // Register form state
  const [registerForm, setRegisterForm] = useState({
    pharmacyName: '',
    ownerName: '',
    phone: '',
    licenseNumber: '',
    email: '',
    password: '',
    city: 'Bengaluru',
    bankName: 'State Bank of India',
    bankAccount: '',
    openTime: '08:00 AM',
    closeTime: '10:00 PM',
  });
  
  const [registerError, setRegisterError] = useState('');

  // Document states
  const [uploadedDocuments, setUploadedDocuments] = useState<{
    drugLicense: { name: string; size: string; type: string } | null;
    taxCertificate: { name: string; size: string; type: string } | null;
    pharmacistId: { name: string; size: string; type: string } | null;
  }>({
    drugLicense: null,
    taxCertificate: null,
    pharmacistId: null,
  });

  const [dragActiveField, setDragActiveField] = useState<string | null>(null);

  // Onboarding slides
  const slides = [
    {
      icon: <FileText className="w-12 h-12 text-maroon" />,
      title: "Digital Prescription Dispatch",
      description: "Linkk. connects your pharmacy directly with registered local patients uploading verified health prescriptions. Receive, review, and dispatch digitally.",
      accent: "bg-maroon-soft text-maroon"
    },
    {
      icon: <Truck className="w-12 h-12 text-maroon" />,
      title: "Automated Courier Syncing",
      description: "No dedicated delivery boys required. Our real-time dispatcher system automatically matches your prepare-state with nearby Linkk. drivers.",
      accent: "bg-maroon-soft text-maroon"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-maroon" />,
      title: "Real-time LED Revenue",
      description: "Track your gross revenues, platform service commissions, and track automated sweep payouts securely to your bank account every Saturday afternoon.",
      accent: "bg-maroon-soft text-maroon"
    }
  ];

  // Quick helper to fill demo data
  const handleQuickDemoFill = () => {
    setRegisterForm({
      pharmacyName: "Grand Central Apothecary",
      ownerName: "Dr. Lokesh Gowda",
      phone: "+91 98450 12345",
      licenseNumber: "DL-38491-BEN-2026",
      email: "lokesh@grandcentral.co",
      password: "password123",
      city: "Bengaluru East",
      bankName: "HDFC Bank Ltd",
      bankAccount: "5010048291039",
      openTime: "08:30 AM",
      closeTime: "09:30 PM",
    });
    setUploadedDocuments({
      drugLicense: { name: "drug-license-2026_verified.pdf", size: "2.4 MB", type: "application/pdf" },
      taxCertificate: { name: "gst-in_grandcentral_apothecary.pdf", size: "1.1 MB", type: "application/pdf" },
      pharmacistId: { name: "pharmacist_council_card_lg.jpg", size: "840 KB", type: "image/jpeg" },
    });
    setRegisterError('');
  };

  const handleNextPage = () => {
    if (onboardingPage < slides.length - 1) {
      setOnboardingPage(prev => prev + 1);
    } else {
      setFlowState('login');
    }
  };

  const handlePrevPage = () => {
    if (onboardingPage > 0) {
      setOnboardingPage(prev => prev - 1);
    }
  };

  // Demo standard credentials check
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError("Please enter both email and password.");
      return;
    }

    // Standard demo checks: permit any or check format
    if (loginPassword.length < 4) {
      setLoginError("Password must be at least 4 characters.");
      return;
    }

    // Success login: Load standard demo profile or derive from email
    const derivedName = loginEmail.split('@')[0];
    const uppercaseChar = derivedName.charAt(0).toUpperCase() || 'L';
    const profile: Profile = {
      name: derivedName.replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()) + " Pharmacy",
      username: derivedName,
      phone: "+91 99012 34567",
      avatar: uppercaseChar
    };
    
    const hours: OpeningHours = {
      open: "09:00 AM",
      close: "09:30 PM"
    };

    localStorage.setItem('linkk_is_registered', 'true');
    onCompleted(profile, hours);
  };

  // Step-by-step validator for Register steps
  const validateRegisterStep = () => {
    setRegisterError('');
    if (registerStep === 1) {
      if (!registerForm.pharmacyName.trim()) {
        setRegisterError("Pharmacy or clinic name is required.");
        return false;
      }
      if (!registerForm.ownerName.trim()) {
        setRegisterError("Owner or pharmacist lead name is required.");
        return false;
      }
      if (!registerForm.phone.trim()) {
        setRegisterError("Contact telephone number is required.");
        return false;
      }
      if (!registerForm.licenseNumber.trim()) {
        setRegisterError("State Drug License is required for verify.");
        return false;
      }
      if (!registerForm.email.includes('@')) {
        setRegisterError("Please enter a valid business email address.");
        return false;
      }
      if (registerForm.password.length < 5) {
        setRegisterError("Please secure the account with a password of at least 5 chars.");
        return false;
      }
    } else if (registerStep === 2) {
      if (!registerForm.bankAccount.trim() || registerForm.bankAccount.length < 8) {
        setRegisterError("Please provide a valid settlement bank account number.");
        return false;
      }
    } else if (registerStep === 3) {
      if (!uploadedDocuments.drugLicense) {
        setRegisterError("Medical Drug License document copy is required.");
        return false;
      }
      if (!uploadedDocuments.taxCertificate) {
        setRegisterError("GST or Corporate Tax certificate document copy is required.");
        return false;
      }
      if (!uploadedDocuments.pharmacistId) {
        setRegisterError("Registered Pharmacist ID card document is required.");
        return false;
      }
    }
    return true;
  };

  const handleRegisterNext = () => {
    if (validateRegisterStep()) {
      if (registerStep < 4) {
        setRegisterStep(prev => prev + 1);
      }
    }
  };

  const handleRegisterBack = () => {
    if (registerStep > 1) {
      setRegisterStep(prev => prev - 1);
    } else {
      setFlowState('login');
    }
  };

  const handleFinalizeRegistration = () => {
    // Produce profile object
    const finalProfile: Profile = {
      name: registerForm.pharmacyName,
      username: registerForm.ownerName.toLowerCase().split(' ').filter(Boolean).slice(-1)[0] || 'vendor',
      phone: registerForm.phone,
      avatar: registerForm.pharmacyName.charAt(0).toUpperCase() || 'P'
    };

    const finalHours: OpeningHours = {
      open: registerForm.openTime,
      close: registerForm.closeTime
    };

    localStorage.setItem('linkk_is_registered', 'true');
    onCompleted(finalProfile, finalHours);
  };

  const handleDragOver = (e: React.DragEvent, fieldKey: string) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActiveField(fieldKey);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActiveField(null);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = 1;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const handleFileDropOrSelect = (files: FileList | null, fieldKey: 'drugLicense' | 'taxCertificate' | 'pharmacistId') => {
    setDragActiveField(null);
    setRegisterError('');
    if (!files || files.length === 0) return;
    const file = files[0];
    
    setUploadedDocuments(prev => ({
      ...prev,
      [fieldKey]: {
        name: file.name,
        size: formatFileSize(file.size),
        type: file.type
      }
    }));
  };

  const handleRemoveFile = (fieldKey: 'drugLicense' | 'taxCertificate' | 'pharmacistId') => {
    setUploadedDocuments(prev => ({
      ...prev,
      [fieldKey]: null
    }));
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-6 px-1 select-none" id="onboarding-flow-root">
      
      {/* ONBOARDING STATE */}
      {flowState === 'onboarding' && (
        <div className="flex-1 flex flex-col justify-between" id="onboard-view">
          {/* Header */}
          <div className="flex justify-between items-center px-2" id="onboard-header">
            <div className="flex items-baseline" id="brand-logo-view">
              <span className="text-2xl font-serif-logo font-black tracking-tight text-gray-900">Linkk</span>
              <span className="text-2xl font-serif-logo font-black text-red-650 text-red-600 block pl-0.5 animate-pulse">.</span>
            </div>
            <button 
              onClick={() => setFlowState('login')}
              className="text-xs text-gray-400 font-bold hover:text-maroon transition-colors cursor-pointer"
              id="onboard-skip-btn"
            >
              Skip
            </button>
          </div>

          {/* Carousel slide contents */}
          <div className="flex-1 flex flex-col justify-center my-8 text-center px-4 animate-fadeIn" id="onboard-content" key={onboardingPage}>
            <div className="flex justify-center mb-6" id="onboard-icon-shell">
              <div className={`p-6 rounded-3xl ${slides[onboardingPage].accent} shadow-md flex items-center justify-center`} id="onboard-icon-box">
                {slides[onboardingPage].icon}
              </div>
            </div>
            <h2 className="text-2xl font-display font-black text-gray-950 tracking-tight leading-tight uppercase mb-3" id="onboard-slide-title">
              {slides[onboardingPage].title}
            </h2>
            <p className="text-xs text-gray-500 font-medium leading-relaxed max-w-sm mx-auto" id="onboard-slide-desc">
              {slides[onboardingPage].description}
            </p>
          </div>

          {/* Footer Navigation controls */}
          <div className="space-y-6 px-2" id="onboard-footer">
            {/* Pagination dots */}
            <div className="flex justify-center space-x-2" id="pagination-dots">
              {slides.map((_, idx) => (
                <span 
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${onboardingPage === idx ? 'w-6 bg-maroon' : 'w-2 bg-gray-250 bg-gray-200'}`}
                  id={`dot-${idx}`}
                />
              ))}
            </div>

            {/* Carousel Buttons */}
            <div className="flex items-center justify-between" id="onboard-action-buttons">
              {onboardingPage > 0 ? (
                <button
                  onClick={handlePrevPage}
                  className="p-3 text-gray-500 hover:text-maroon border border-gray-150 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center cursor-pointer"
                  id="onboard-back-action"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              ) : (
                <div className="w-11" />
              )}

              <button
                onClick={handleNextPage}
                className="px-6 py-3 bg-maroon hover:bg-maroon-dark text-white rounded-xl font-bold flex items-center gap-2 cursor-pointer shadow-sm transition-colors text-xs"
                id="onboard-next-action"
              >
                <span>{onboardingPage === slides.length - 1 ? "Get Started" : "Next Slide"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN STATE */}
      {flowState === 'login' && (
        <div className="flex-1 flex flex-col justify-between" id="login-view">
          {/* Header */}
          <div className="text-center mt-4" id="login-header">
            <div className="flex justify-center items-baseline mb-2" id="login-logo font-serif-logo">
              <span className="text-4xl font-serif-logo font-black tracking-tighter text-gray-900">Linkk</span>
              <span className="text-4xl font-serif-logo font-black text-red-600 pl-0.5 animate-pulse">.</span>
            </div>
            <p className="text-[11px] text-gray-400 font-mono tracking-widest uppercase mb-1">Provider Console</p>
            <h3 className="text-lg font-display font-black text-maroon uppercase tracking-tight">Welcome Back Partner</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="my-6 space-y-4 px-2" id="login-form">
            {loginError && (
              <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2" id="login-error-alert">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{loginError}</span>
              </div>
            )}

            <div className="space-y-1" id="login-email-shell">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Registered Email Address</label>
              <div className="relative" id="email-field-wrapper">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@pharmacy.com"
                  className="w-full text-xs font-medium pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                  id="login-email-input"
                />
              </div>
            </div>

            <div className="space-y-1" id="login-pw-shell">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Secure Password</label>
              <div className="relative" id="password-field-wrapper">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs font-medium pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800 font-mono"
                  id="login-password-input"
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-[11px] pt-1" id="login-options-hint">
              <span className="text-gray-400 font-semibold font-mono">Demo Password: admin</span>
              <span className="text-maroon font-bold hover:underline cursor-pointer">Forgot?</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tracking-wide uppercase h-12"
              id="login-submit-button"
            >
              <span>Verify & Login</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Sandbox helper */}
          <div className="bg-maroon-soft border border-maroon/5 rounded-2xl p-3.5 text-center px-4" id="sandbox-login-quickbar">
            <p className="text-[10px] text-maroon/90 font-medium leading-relaxed">
              💡 **AI Studio Sandbox Mode**: Any demo credentials can be used. Entering a custom email registered address creates a fresh credentials layout dynamically.
            </p>
          </div>

          {/* Registration link trigger */}
          <div className="text-center pt-4 border-t border-gray-100" id="login-footer">
            <p className="text-xs text-gray-500 font-semibold">
              New medical center or pharmacy?
            </p>
            <button
              onClick={() => {
                setFlowState('register');
                setRegisterStep(1);
                setRegisterError('');
              }}
              className="text-xs font-extrabold text-maroon hover:underline focus:outline-hidden mt-1 cursor-pointer tracking-wide"
              id="register-now-trigger-link"
            >
              Register Now with Linkk.
            </button>
          </div>
        </div>
      )}

      {/* REGISTER STATE */}
      {flowState === 'register' && (
        <div className="flex-1 flex flex-col justify-between" id="register-view">
          {/* Header & Step progress tracker bar */}
          <div id="register-header">
            <div className="flex items-center justify-between" id="register-header-controls">
              <button 
                onClick={handleRegisterBack}
                className="p-1 px-1.5 border border-gray-150 rounded-lg hover:bg-gray-55 text-gray-500 cursor-pointer"
                id="register-back-btn"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-baseline" id="register-header-logo">
                <span className="text-2xl font-serif-logo font-black tracking-tight text-gray-900">Linkk</span>
                <span className="text-2xl font-serif-logo font-black text-red-650 text-red-600 block pl-0.5">.</span>
              </div>
              <button
                type="button"
                onClick={handleQuickDemoFill}
                className="text-[10px] bg-red-50 text-maroon border border-maroon/10 hover:bg-maroon-soft font-bold rounded-md px-2 py-1 cursor-pointer"
                id="demo-fill-btn"
              >
                Demo Fill
              </button>
            </div>

            {/* Step Progress indicators */}
            <div className="mt-4 flex items-center space-x-2" id="register-progress-bar">
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden" id="bar-track">
                <span 
                  className="bg-maroon h-full block transition-all duration-300"
                  style={{ width: `${(registerStep / 4) * 100}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-gray-400 font-bold uppercase shrink-0">
                Step {registerStep} of 4
              </span>
            </div>
          </div>

          {/* REGISTER STEP 1: License, Name and Basic Info */}
          {registerStep === 1 && (
            <div className="flex-1 flex flex-col justify-between my-5 space-y-4 px-2 overflow-y-auto max-h-[460px] scrollbar-thin" id="step-1-form">
              <div>
                <h4 className="text-sm font-display font-black text-maroon uppercase tracking-wide">Pharmacy Credentials</h4>
                <p className="text-[11px] text-gray-400 leading-snug">Let us synchronize your medical verification profile.</p>
              </div>

              {registerError && (
                <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2" id="register-error-alert-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-semibold">{registerError}</span>
                </div>
              )}

              <div className="space-y-4" id="step-1-inputs">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Pharmacy/Clinic Name</label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      value={registerForm.pharmacyName}
                      onChange={(e) => setRegisterForm({...registerForm, pharmacyName: e.target.value})}
                      placeholder="e.g. Apollo Medicine Express"
                      className="w-full text-xs font-medium pl-9 pr-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Lead Pharmacist Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                      <input 
                        type="text" 
                        value={registerForm.ownerName}
                        onChange={(e) => setRegisterForm({...registerForm, ownerName: e.target.value})}
                        placeholder="e.g. Dr. Gowda"
                        className="w-full text-xs font-medium pl-9 pr-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Phone Number</label>
                    <input 
                      type="text" 
                      value={registerForm.phone}
                      onChange={(e) => setRegisterForm({...registerForm, phone: e.target.value})}
                      placeholder="+91 98450 99221"
                      className="w-full text-xs font-mono font-medium px-3.5 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Drug License Registration Number</label>
                  <div className="relative">
                    <ShieldCheck className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      value={registerForm.licenseNumber}
                      onChange={(e) => setRegisterForm({...registerForm, licenseNumber: e.target.value})}
                      placeholder="e.g. DL-20412/KA-2026"
                      className="w-full text-xs font-mono pl-9 pr-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800 uppercase"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Business Email</label>
                    <input 
                      type="email" 
                      value={registerForm.email}
                      onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                      placeholder="partner@apollomed.com"
                      className="w-full text-xs font-medium px-3.5 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Password</label>
                    <input 
                      type="password" 
                      value={registerForm.password}
                      onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                      placeholder="••••••••"
                      className="w-full text-xs font-mono font-medium px-3.5 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleRegisterNext}
                className="w-full py-3.5 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tracking-wide uppercase h-12"
                id="step-1-next"
              >
                <span>Continue to Business Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* REGISTER STEP 2: Location, Hours and Settlement Accounts */}
          {registerStep === 2 && (
            <div className="flex-1 flex flex-col justify-between my-5 space-y-4 px-2 overflow-y-auto max-h-[460px] scrollbar-thin" id="step-2-form">
              <div>
                <h4 className="text-sm font-display font-black text-maroon uppercase tracking-wide">Operation Configuration</h4>
                <p className="text-[11px] text-gray-400 leading-snug">Configure your service hours and payment settlements channel.</p>
              </div>

              {registerError && (
                <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2" id="register-error-alert-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-semibold">{registerError}</span>
                </div>
              )}

              <div className="space-y-4" id="step-2-inputs">
                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Operation Territory/City</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      value={registerForm.city}
                      onChange={(e) => setRegisterForm({...registerForm, city: e.target.value})}
                      placeholder="e.g. Bengaluru East, Indiranagar"
                      className="w-full text-xs font-medium pl-9 pr-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Opening Time</label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      <select 
                        value={registerForm.openTime}
                        onChange={(e) => setRegisterForm({...registerForm, openTime: e.target.value})}
                        className="w-full text-xs font-semibold pl-9 pr-2 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800 cursor-pointer"
                      >
                        <option value="06:00 AM">06:00 AM</option>
                        <option value="07:00 AM">07:00 AM</option>
                        <option value="08:00 AM">08:00 AM</option>
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Closing Time</label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                      <select 
                        value={registerForm.closeTime}
                        onChange={(e) => setRegisterForm({...registerForm, closeTime: e.target.value})}
                        className="w-full text-xs font-semibold pl-9 pr-2 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800 cursor-pointer"
                      >
                        <option value="08:00 PM">08:00 PM</option>
                        <option value="09:00 PM">09:00 PM</option>
                        <option value="10:00 PM">10:00 PM</option>
                        <option value="11:00 PM">11:00 PM</option>
                        <option value="12:00 AM">12:00 AM (Midnight)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-maroon-soft text-maroon border border-maroon/5 rounded-xl text-[10px] leading-relaxed">
                  📢 **Automation Courier Routing**: Matching with open/closing hours ensures courier drivers sync correctly and prevent rejected medicine dispatches.
                </div>

                <div className="space-y-1 border-t border-gray-100 pt-3">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Weekly Settlement Bank Name</label>
                  <input 
                    type="text" 
                    value={registerForm.bankName}
                    onChange={(e) => setRegisterForm({...registerForm, bankName: e.target.value})}
                    placeholder="e.g. State Bank of India"
                    className="w-full text-xs font-semibold px-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">Bank Account Number</label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      value={registerForm.bankAccount}
                      onChange={(e) => setRegisterForm({...registerForm, bankAccount: e.target.value})}
                      placeholder="Account number or IBAN code"
                      className="w-full text-xs font-mono font-medium pl-9 pr-3 py-3 bg-gray-50 border border-gray-150 rounded-xl focus:outline-hidden focus:border-maroon focus:bg-white transition-all text-gray-800"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleRegisterNext}
                className="w-full py-3.5 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tracking-wide uppercase h-12"
                id="step-2-next"
              >
                <span>Continue to Document Upload</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* REGISTER STEP 3: Document Verification Uploads */}
          {registerStep === 3 && (
            <div className="flex-1 flex flex-col justify-between my-5 space-y-4 px-2 overflow-y-auto max-h-[460px] scrollbar-thin" id="step-3-doc-uploads">
              <div>
                <h4 className="text-sm font-display font-black text-maroon uppercase tracking-wide">Document Verification</h4>
                <p className="text-[11px] text-gray-400 leading-snug">Upload scanned copies or clear photos of your official licenses for digital verification.</p>
              </div>

              {registerError && (
                <div className="bg-red-50 text-red-700 text-xs p-3 rounded-xl border border-red-100 flex items-center gap-2" id="register-error-alert-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span className="font-semibold">{registerError}</span>
                </div>
              )}

              <div className="space-y-4" id="document-upload-zones">
                {/* Field 1: Drug License */}
                <div className="space-y-1.5" id="zone-drug-license">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">1. State Drug License (Form 20 / 21) <span className="text-red-500">*</span></label>
                  
                  {uploadedDocuments.drugLicense ? (
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-150 rounded-xl" id="drug-license-uploaded-view">
                      <div className="flex items-center space-x-2.5 min-w-0" id="dl-file-details">
                        <Paperclip className="w-4 h-4 text-maroon shrink-0" />
                        <div className="truncate" id="dl-file-meta">
                          <p className="text-[11px] font-bold text-gray-800 truncate leading-tight">{uploadedDocuments.drugLicense.name}</p>
                          <p className="text-[9px] text-gray-400 font-semibold font-mono">{uploadedDocuments.drugLicense.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile('drugLicense')}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        id="btn-remove-drug-license"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDragOver={(e) => handleDragOver(e, 'drugLicense')}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFileDropOrSelect(e.dataTransfer.files, 'drugLicense');
                      }}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-150 ${
                        dragActiveField === 'drugLicense'
                          ? 'border-maroon bg-maroon-soft/20 scale-[0.99]'
                          : 'border-gray-200 hover:border-maroon/30 hover:bg-gray-50/55'
                      }`}
                      onClick={() => document.getElementById('input-drug-license')?.click()}
                      id="drug-license-dropzone"
                    >
                      <input
                        type="file"
                        id="input-drug-license"
                        className="hidden"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) => handleFileDropOrSelect(e.target.files, 'drugLicense')}
                      />
                      <UploadCloud className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-[11px] font-bold text-gray-700">Click or drag file here</p>
                      <p className="text-[9px] text-gray-400 mt-0.5 font-mono">PDF, PNG, or JPG (Max 5MB)</p>
                    </div>
                  )}
                </div>

                {/* Field 2: GST / Tax Registration */}
                <div className="space-y-1.5" id="zone-tax-cert">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">2. GSTIN / Corporate Tax Registration <span className="text-red-500">*</span></label>
                  
                  {uploadedDocuments.taxCertificate ? (
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-150 rounded-xl" id="tax-cert-uploaded-view">
                      <div className="flex items-center space-x-2.5 min-w-0" id="tax-file-details">
                        <Paperclip className="w-4 h-4 text-maroon shrink-0" />
                        <div className="truncate" id="tax-file-meta">
                          <p className="text-[11px] font-bold text-gray-800 truncate leading-tight">{uploadedDocuments.taxCertificate.name}</p>
                          <p className="text-[9px] text-gray-400 font-semibold font-mono">{uploadedDocuments.taxCertificate.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile('taxCertificate')}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        id="btn-remove-tax-cert"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDragOver={(e) => handleDragOver(e, 'taxCertificate')}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFileDropOrSelect(e.dataTransfer.files, 'taxCertificate');
                      }}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-150 ${
                        dragActiveField === 'taxCertificate'
                          ? 'border-maroon bg-maroon-soft/20 scale-[0.99]'
                          : 'border-gray-200 hover:border-maroon/30 hover:bg-gray-50/55'
                      }`}
                      onClick={() => document.getElementById('input-tax-cert')?.click()}
                      id="tax-cert-dropzone"
                    >
                      <input
                        type="file"
                        id="input-tax-cert"
                        className="hidden"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) => handleFileDropOrSelect(e.target.files, 'taxCertificate')}
                      />
                      <UploadCloud className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-[11px] font-bold text-gray-700">Click or drag file here</p>
                      <p className="text-[9px] text-gray-400 mt-0.5 font-mono">PDF, PNG, or JPG (Max 5MB)</p>
                    </div>
                  )}
                </div>

                {/* Field 3: Pharmacist Council ID */}
                <div className="space-y-1.5" id="zone-pharmacist-id">
                  <label className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block">3. Registered Pharmacist Council Certificate <span className="text-red-500">*</span></label>
                  
                  {uploadedDocuments.pharmacistId ? (
                    <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-150 rounded-xl" id="pharmacist-id-uploaded-view">
                      <div className="flex items-center space-x-2.5 min-w-0" id="pharm-file-details">
                        <Paperclip className="w-4 h-4 text-maroon shrink-0" />
                        <div className="truncate" id="pharm-file-meta">
                          <p className="text-[11px] font-bold text-gray-800 truncate leading-tight">{uploadedDocuments.pharmacistId.name}</p>
                          <p className="text-[9px] text-gray-400 font-semibold font-mono">{uploadedDocuments.pharmacistId.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile('pharmacistId')}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        id="btn-remove-pharmacist-id"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDragOver={(e) => handleDragOver(e, 'pharmacistId')}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleFileDropOrSelect(e.dataTransfer.files, 'pharmacistId');
                      }}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all duration-150 ${
                        dragActiveField === 'pharmacistId'
                          ? 'border-maroon bg-maroon-soft/20 scale-[0.99]'
                          : 'border-gray-200 hover:border-maroon/30 hover:bg-gray-50/55'
                      }`}
                      onClick={() => document.getElementById('input-pharmacist-id')?.click()}
                      id="pharmacist-id-dropzone"
                    >
                      <input
                        type="file"
                        id="input-pharmacist-id"
                        className="hidden"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={(e) => handleFileDropOrSelect(e.target.files, 'pharmacistId')}
                      />
                      <UploadCloud className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-[11px] font-bold text-gray-700">Click or drag file here</p>
                      <p className="text-[9px] text-gray-400 mt-0.5 font-mono">PDF, PNG, or JPG (Max 5MB)</p>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={handleRegisterNext}
                className="w-full py-3.5 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tracking-wide uppercase h-12"
                id="step-3-next"
              >
                <span>Continue to Summary</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* REGISTER STEP 4: Terms Agreement & Welcome Splasher */}
          {registerStep === 4 && (
            <div className="flex-1 flex flex-col justify-between my-5 space-y-4 px-2" id="step-4-form animate-fadeIn">
              <div className="text-center py-4" id="step-4-badge-header">
                <div className="inline-flex items-center justify-center p-4 bg-maroon-soft text-maroon border border-maroon/10 rounded-full mb-3" id="welcome-star">
                  <Sparkles className="w-10 h-10 animate-pulse" />
                </div>
                <h4 className="text-lg font-display font-black text-maroon uppercase tracking-wide">Almost Complete!</h4>
                <p className="text-[11px] text-gray-400 max-w-xs mx-auto leading-normal">
                  You are joining the most efficient delivery network Linkk. as a primary medical vendor.
                </p>
              </div>

              {/* Agreement summary display */}
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-3 text-left" id="step-4-checklist">
                <h5 className="text-[10px] uppercase font-black tracking-widest text-gray-400">Our Shared Covenant</h5>
                
                <div className="flex items-start space-x-2.5" id="covenant-line-1">
                  <Check className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-snug">
                     <strong>10.0% standard platform charge</strong> applies on successful patient medic dispatch orders.
                  </p>
                </div>

                <div className="flex items-start space-x-2.5" id="covenant-line-2">
                  <Check className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-snug">
                    I verify that <strong>{registerForm.pharmacyName}</strong> holds a verified license: <code className="text-maroon font-mono font-bold bg-maroon-soft px-1 rounded text-[10px]">{registerForm.licenseNumber}</code>.
                  </p>
                </div>

                <div className="flex items-start space-x-2.5" id="covenant-line-3">
                  <Check className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-snug">
                    Our operating hours are set to: <strong>{registerForm.openTime} to {registerForm.closeTime}</strong>.
                  </p>
                </div>

                <div className="flex items-start space-x-2.5" id="covenant-line-4">
                  <Check className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-snug">
                    Licenses uploaded: <strong className="font-mono text-[10px] text-gray-800">{uploadedDocuments.drugLicense?.name || 'drug-license.pdf'}</strong> and 2 other credentials.
                  </p>
                </div>
              </div>

              <div className="pt-2" id="step-4-finalize-trigger">
                <button
                  onClick={handleFinalizeRegistration}
                  className="w-full py-4 bg-maroon hover:bg-maroon-dark text-white font-extrabold rounded-xl transition-all duration-200 text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tracking-wide uppercase h-13"
                  id="btn-register-complete"
                >
                  <Check className="w-4 h-4" />
                  <span>Verify and Activate Account</span>
                </button>
                <p className="text-[9px] text-gray-450 text-gray-400 text-center mt-2 leading-relaxed">
                  By clicking activate, you agree to local drug dispatch terms and confirm medical regulatory compliance.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
