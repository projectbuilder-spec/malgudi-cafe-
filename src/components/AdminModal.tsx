import React, { useEffect, useState } from 'react';
import { Lock, LogOut, X, Check, RotateCcw, Radio, Clock } from 'lucide-react';
import { MenuCategory, getLiveCafeCounterStats } from '../data/cafeData';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  dailyCups: number;
  onUpdateDailyCups: (val: number) => void;
  onResetDailyCups: () => void;
  menu: MenuCategory[];
  onUpdatePrice: (categoryId: string, itemId: string, newPrice: number) => void;
  onResetMenu: () => void;
}

const ADMIN_SESSION_KEY = 'malenadu_admin_auth_v1';
const DEFAULT_PASSCODE = 'malgudi2021';

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  dailyCups,
  onUpdateDailyCups,
  onResetDailyCups,
  menu,
  onUpdatePrice,
  onResetMenu,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [draftCups, setDraftCups] = useState(String(dailyCups));
  const [liveStats, setLiveStats] = useState(() => getLiveCafeCounterStats(dailyCups));
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraftCups(String(dailyCups));
  }, [dailyCups]);

  useEffect(() => {
    if (!isOpen || !isAuthenticated) return;
    setLiveStats(getLiveCafeCounterStats(dailyCups));
    const t = window.setInterval(() => {
      setLiveStats(getLiveCafeCounterStats(dailyCups));
    }, 1000);
    return () => window.clearInterval(t);
  }, [isOpen, isAuthenticated, dailyCups]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === DEFAULT_PASSCODE) {
      setIsAuthenticated(true);
      setError('');
      setPasscode('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      } catch {
        // ignore
      }
    } else {
      setError('Invalid passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleSaveCups = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(draftCups.replace(/[^0-9]/g, ''), 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      onUpdateDailyCups(parsed);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Portal"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0F2E1E] border border-[#C89B3C]/50 text-[#FBF7EE] shadow-2xl p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#FBF7EE] cursor-pointer"
          aria-label="Close Admin Portal"
        >
          <X className="w-4 h-4" />
        </button>

        {!isAuthenticated ? (
          <form onSubmit={handleLogin} className="max-w-sm mx-auto py-6 space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#C89B3C]/20 border border-[#C89B3C]/40 flex items-center justify-center mx-auto text-[#DFB963]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif-display text-3xl font-bold text-[#FBF7EE]">
                Owner Admin Login
              </h2>
              <p className="text-xs text-[#FBF7EE]/70 mt-1">
                Sign in to manage daily chai pace, view live working-hours analytics, and update menu prices.
              </p>
            </div>

            <div className="text-left space-y-1.5">
              <label htmlFor="admin-passcode" className="text-xs font-semibold text-[#DFB963]">
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-4 py-3 rounded-xl bg-[#0A1F14] border border-[#C89B3C]/40 text-[#FBF7EE] text-sm focus:outline-none focus:border-[#C89B3C]"
                required
              />
              {error && <p className="text-xs text-red-400">{error}</p>}
              <p className="text-[11px] text-[#FBF7EE]/50">
                Default owner passcode: <code className="text-[#DFB963]">malgudi2021</code>
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#C89B3C] hover:bg-[#DFB963] text-[#1D1109] font-bold text-sm cursor-pointer"
            >
              Sign In to Admin
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pr-8 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#DFB963] font-semibold">
                  Owner Dashboard
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold">
                  Malenadu Malgudi Cafe Admin
                </h2>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>

            {/* Live Working-Hours Analytics (Admin-only) */}
            <div className="rounded-2xl bg-[#0A1F14] border border-[#C89B3C]/30 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#68EE98]">
                  <Radio className={`w-3.5 h-3.5 ${liveStats.isOpen ? 'animate-pulse' : ''}`} />
                  {liveStats.statusLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#FBF7EE]/75 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#DFB963]" />
                  {liveStats.istDayName}, {liveStats.istTimeFormatted} IST
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[10px] uppercase text-[#DFB963]">Sold Today</p>
                  <p className="font-serif-display text-2xl font-bold tabular-nums">
                    {liveStats.cupsSoldToday.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-[#DFB963]">Rate / Min</p>
                  <p className="font-serif-display text-2xl font-bold text-[#F5C542] tabular-nums">
                    ~{liveStats.cupsPerMinute}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-[#DFB963]">Daily Pace</p>
                  <p className="font-serif-display text-2xl font-bold tabular-nums">
                    {liveStats.progressPct.toFixed(1)}%
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveCups} className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                <label htmlFor="admin-cups-input" className="text-xs font-semibold text-[#DFB963]">
                  Daily Chai Target:
                </label>
                <input
                  id="admin-cups-input"
                  type="number"
                  min={1}
                  max={1000000}
                  value={draftCups}
                  onChange={(e) => setDraftCups(e.target.value)}
                  className="w-28 px-3 py-1.5 rounded-lg bg-[#163F29] border border-[#C89B3C] text-sm font-bold text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-[#C89B3C] text-[#1D1109] text-xs font-bold cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={onResetDailyCups}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset (13,000)
                </button>
                {savedNotice && <span className="text-xs text-[#68EE98]">Saved!</span>}
              </form>
            </div>

            {/* Menu Price Manager */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-display text-2xl font-bold text-[#DFB963]">
                  Manage Menu Prices
                </h3>
                <button
                  type="button"
                  onClick={onResetMenu}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset All Prices
                </button>
              </div>

              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {menu.map((cat) => (
                  <div key={cat.id} className="rounded-2xl bg-[#163F29]/70 border border-white/10 p-4 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#DFB963]">
                      {cat.title}
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {cat.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 bg-[#0A1F14]/70 px-3 py-2 rounded-xl"
                        >
                          <span className="text-xs font-medium truncate">{item.name}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="text-xs text-[#DFB963]">₹</span>
                            <input
                              type="number"
                              min={1}
                              value={item.price}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!Number.isNaN(val) && val >= 0) {
                                  onUpdatePrice(cat.id, item.id, val);
                                }
                              }}
                              aria-label={`Price for ${item.name}`}
                              className="w-16 px-2 py-1 rounded bg-[#163F29] border border-[#C89B3C]/50 text-xs font-bold text-right text-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
