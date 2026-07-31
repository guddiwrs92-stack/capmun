import React, { useState } from 'react';
import { X, CheckCircle2, CreditCard, User, Building, Newspaper, ArrowRight, ArrowLeft, Sparkles, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Committee, ConferenceConfig, RegistrationType } from '../types/mun';

interface RegistrationModalProps {
  isOpen: boolean;
  initialType?: RegistrationType;
  initialCommitteeCode?: string;
  config: ConferenceConfig;
  committees: Committee[];
  onClose: () => void;
  isDarkMode: boolean;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  initialType = 'delegate',
  initialCommitteeCode,
  config,
  committees,
  onClose,
  isDarkMode
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<number>(1);
  const [type, setType] = useState<RegistrationType>(initialType);
  
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [grade, setGrade] = useState('');
  const [selectedCommittee, setSelectedCommittee] = useState(initialCommitteeCode || committees[0]?.code || 'UNGA');
  const [countryPreference1, setCountryPreference1] = useState('');
  const [countryPreference2, setCountryPreference2] = useState('');
  const [delegationSize, setDelegationSize] = useState('5');
  const [selectedPayment, setSelectedPayment] = useState('UPI / GPay');
  
  // Completed status
  const [registrationRef, setRegistrationRef] = useState<string | null>(null);

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Submit registration
      const randomRef = 'OCSE-MUN-' + Math.floor(100000 + Math.random() * 900000);
      setRegistrationRef(randomRef);
      setStep(4);

      // Trigger confetti celebration!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 my-8 transition-all ${
        isDarkMode ? 'bg-[#0B1F3A] border border-white/15 text-white shadow-2xl' : 'bg-white text-slate-900 border border-slate-200 shadow-2xl'
      }`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-800/60 hover:bg-slate-700 text-slate-300 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#1677FF]/20 text-[#4DA3FF] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>OFFICIAL DELEGATE REGISTRATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold">
            OCSE MUN 2026 Registration
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Complete the form below to reserve your seat at the conference.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 gap-2 mb-8 text-center text-xs font-semibold">
          <div className={`pb-2 border-b-2 transition-colors ${step >= 1 ? 'border-[#1677FF] text-[#4DA3FF]' : 'border-slate-800 text-slate-500'}`}>
            1. Role
          </div>
          <div className={`pb-2 border-b-2 transition-colors ${step >= 2 ? 'border-[#1677FF] text-[#4DA3FF]' : 'border-slate-800 text-slate-500'}`}>
            2. Details
          </div>
          <div className={`pb-2 border-b-2 transition-colors ${step >= 3 ? 'border-[#1677FF] text-[#4DA3FF]' : 'border-slate-800 text-slate-500'}`}>
            3. Payment
          </div>
          <div className={`pb-2 border-b-2 transition-colors ${step >= 4 ? 'border-[#D6B36A] text-[#D6B36A]' : 'border-slate-800 text-slate-500'}`}>
            4. Confirmed
          </div>
        </div>

        {/* Form Body */}
        {step < 4 ? (
          <form onSubmit={handleNextStep} className="space-y-6">
            
            {/* STEP 1: Registration Type */}
            {step === 1 && (
              <div className="space-y-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Select Registration Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setType('delegate')}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      type === 'delegate'
                        ? 'bg-[#1677FF]/20 border-[#1677FF] text-white shadow-lg'
                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:bg-slate-800/70'
                    }`}
                  >
                    <User className="w-6 h-6 text-[#D6B36A] mb-2" />
                    <span className="block font-bold text-sm text-white">DELEGATE</span>
                    <span className="text-[11px] text-slate-400">Individual participation in a committee.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setType('press')}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      type === 'press'
                        ? 'bg-[#1677FF]/20 border-[#1677FF] text-white shadow-lg'
                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:bg-slate-800/70'
                    }`}
                  >
                    <Newspaper className="w-6 h-6 text-[#D6B36A] mb-2" />
                    <span className="block font-bold text-sm text-white">PRESS</span>
                    <span className="text-[11px] text-slate-400">Journalism, reporting & photography.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setType('school')}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      type === 'school'
                        ? 'bg-[#1677FF]/20 border-[#1677FF] text-white shadow-lg'
                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:bg-slate-800/70'
                    }`}
                  >
                    <Building className="w-6 h-6 text-[#D6B36A] mb-2" />
                    <span className="block font-bold text-sm text-white">DELEGATION</span>
                    <span className="text-[11px] text-slate-400">School group allocation (5+ delegates).</span>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#071426] border border-white/10 text-xs text-slate-300 flex items-center justify-between">
                  <span>Registration Fee: <strong className="text-[#D6B36A]">{config.registrationFee}</strong></span>
                  <span>Location: <strong className="text-[#4DA3FF]">{config.city}, {config.state}</strong></span>
                </div>
              </div>
            )}

            {/* STEP 2: Personal & Committee Details */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. rahul@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">School / Institution Name *</label>
                    <input
                      type="text"
                      required
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="e.g. Orchids School"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                </div>

                {type === 'school' ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Expected Delegation Size</label>
                    <input
                      type="number"
                      min="5"
                      max="50"
                      value={delegationSize}
                      onChange={(e) => setDelegationSize(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Committee Preference 1 *</label>
                      <select
                        value={selectedCommittee}
                        onChange={(e) => setSelectedCommittee(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                      >
                        {committees.map((c) => (
                          <option key={c.id} value={c.code}>
                            {c.code} - {c.name} ({c.level})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Country Preference 1</label>
                        <input
                          type="text"
                          value={countryPreference1}
                          onChange={(e) => setCountryPreference1(e.target.value)}
                          placeholder="e.g. India / USA"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">Country Preference 2</label>
                        <input
                          type="text"
                          value={countryPreference2}
                          onChange={(e) => setCountryPreference2(e.target.value)}
                          placeholder="e.g. France / Japan"
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-[#1677FF]"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* STEP 3: Payment & Summary */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Category:</span>
                    <span className="font-bold text-white uppercase">{type}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Delegate Name:</span>
                    <span className="font-bold text-white">{fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Committee:</span>
                    <span className="font-bold text-[#4DA3FF]">{selectedCommittee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Registration Fee:</span>
                    <span className="font-bold text-[#D6B36A]">{config.registrationFee}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Select Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    {config.paymentMethods.map((pm) => (
                      <button
                        key={pm}
                        type="button"
                        onClick={() => setSelectedPayment(pm)}
                        className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                          selectedPayment === pm
                            ? 'bg-[#1677FF]/20 border-[#1677FF] text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 text-[#D6B36A] mb-1" />
                        <span>{pm}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 italic">
                  Note: Upon clicking confirm, your delegate slot will be reserved instantly and a confirmation reference will be generated.
                </p>
              </div>
            )}

            {/* Navigation Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#1677FF] to-[#0B1F3A] border border-[#4DA3FF]/50 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg"
              >
                <span>{step === 3 ? 'CONFIRM & SUBMIT' : 'CONTINUE'}</span>
                <ArrowRight className="w-4 h-4 text-[#D6B36A]" />
              </button>
            </div>

          </form>
        ) : (
          /* STEP 4: Registration Success Confirmation */
          <div className="text-center py-6 space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D6B36A]">
                REGISTRATION SUCCESSFUL
              </span>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">
                Welcome to OCSE MUN 2026!
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md mx-auto">
                Thank you <strong>{fullName}</strong>. Your delegate registration application has been received and logged.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#071426] border border-white/10 max-w-sm mx-auto text-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                REGISTRATION REFERENCE CODE
              </span>
              <span className="text-2xl font-mono font-bold text-[#D6B36A] tracking-wider">
                {registrationRef}
              </span>
              <p className="text-[10px] text-slate-400 mt-2">
                A confirmation summary has been sent to <strong>{email}</strong>.
              </p>
            </div>

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-full bg-[#1677FF] text-white font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#1677FF]/80 transition-colors"
            >
              DONE & CLOSE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
