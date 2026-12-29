import React, { useEffect, useState } from 'react';
import {
  Calendar,
  MapPin,
  Phone,
  Sparkles,
  ShoppingBag,
  Lock,
  Plus,
  Minus,
  X,
  CheckCircle2,
  Download,
  UserPlus,
  Trash2,
  Clock,
  Instagram,
} from 'lucide-react';

interface EventTicket {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  tag?: string;
  active: boolean;
}

interface BookingItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface EventBooking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  items: BookingItem[];
  total: number;
  status: 'Reserved' | 'Paid' | 'Checked In';
  createdAt: string;
}

const STORAGE_KEYS = {
  TICKETS: 'malgudi_2027_tickets',
  BOOKINGS: 'malgudi_2027_bookings',
  VENUE: 'malgudi_2027_venue',
  CART: 'malgudi_2027_cart',
};

const DEFAULT_TICKETS: EventTicket[] = [
  { id: 'stag', name: 'Stag Entry', subtitle: '1 Person · Full Event Access', price: 1499, active: true },
  { id: 'couple', name: 'Couple Pass', subtitle: 'For Two · Full Event Access', price: 2499, tag: 'Popular', active: true },
  { id: 'vip-couple', name: 'VIP Couple Pass', subtitle: 'For Two · Priority Seating & Lounge', price: 3499, tag: 'VIP', active: true },
  { id: 'kids', name: 'Kids Entry', subtitle: '1 Child · Games & Dinner Included', price: 599, active: true },
  { id: 'group5', name: 'Group of 5 Pass', subtitle: 'For Five · Best Value Squad Pack', price: 6499, tag: 'Best Value', active: true },
];

const SEED_BOOKINGS: EventBooking[] = [
  {
    id: 'MLG-2027-1042',
    name: 'Aarav Gowda',
    phone: '9845012345',
    email: 'aarav@example.com',
    notes: 'Veg dinner preference',
    items: [{ id: 'couple', name: 'Couple Pass', price: 2499, qty: 1 }],
    total: 2499,
    status: 'Paid',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'MLG-2027-1043',
    name: 'Sneha Kulkarni',
    phone: '9900112233',
    items: [{ id: 'group5', name: 'Group of 5 Pass', price: 6499, qty: 1 }],
    total: 6499,
    status: 'Reserved',
    createdAt: new Date().toISOString(),
  },
];

const HIGHLIGHTS = [
  { num: '01', title: 'Live Entertainment', desc: 'Interactive games, dance acts & live performances.' },
  { num: '02', title: 'DJ Night & Food', desc: 'Non-stop DJ music paired with delicious dinner.' },
  { num: '03', title: 'Glam Ramp Walk', desc: 'Fashion showcase by Sai Krupa Fashion Academy.' },
  { num: '04', title: 'Grand Countdown', desc: '11:59 PM countdown & Midnight Welcome 2027!' },
];

const SCHEDULE = [
  { time: '7:00 PM', title: 'Entry & Welcome', desc: 'Check-in at Hidden Leaf lawns' },
  { time: '7:30 PM', title: 'Games & Live Dance', desc: 'Interactive crowd games & opening dance' },
  { time: '8:00 PM', title: 'Entertainment & Live Music', desc: 'Live vocals & Glam Ramp Walk' },
  { time: '8:30 PM+', title: 'DJ Music, Dinner & Dance', desc: 'Dinner service & main floor DJ sets' },
  { time: '11:59 PM', title: 'New Year Countdown', desc: 'Grand countdown to 2027' },
  { time: '12:00 AM', title: 'Welcome 2027!', desc: 'Celebration into the night' },
];

const OWNER_PIN = '2027';

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function formatINR(amount: number) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

export const EventSection: React.FC = () => {
  const [tickets, setTickets] = useState<EventTicket[]>(() => loadStorage(STORAGE_KEYS.TICKETS, DEFAULT_TICKETS));
  const [bookings, setBookings] = useState<EventBooking[]>(() => loadStorage(STORAGE_KEYS.BOOKINGS, SEED_BOOKINGS));
  const [venue, setVenue] = useState<string>(() => loadStorage(STORAGE_KEYS.VENUE, 'Hidden Leaf, Shivamogga, Karnataka'));
  const [cart, setCart] = useState<Record<string, number>>(() => loadStorage(STORAGE_KEYS.CART, {}));

  const [countdown, setCountdown] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<EventBooking | null>(null);

  // Guest form state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');

  // Owner Portal state
  const [isOwnerOpen, setIsOwnerOpen] = useState(false);
  const [ownerUnlocked, setOwnerUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [ownerTab, setOwnerTab] = useState<'bookings' | 'settings'>('bookings');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showWalkinForm, setShowWalkinForm] = useState(false);
  const [walkinName, setWalkinName] = useState('');
  const [walkinPhone, setWalkinPhone] = useState('');
  const [walkinTicketId, setWalkinTicketId] = useState('stag');
  const [walkinQty, setWalkinQty] = useState(1);

  useEffect(() => {
    const tick = () => {
      const target = new Date('2026-12-31T19:00:00+05:30').getTime();
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
        hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
        mins: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
        secs: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const updateCart = (ticketId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[ticketId] || 0) + delta);
      const updated = { ...prev };
      if (nextQty === 0) delete updated[ticketId];
      else updated[ticketId] = nextQty;
      saveStorage(STORAGE_KEYS.CART, updated);
      return updated;
    });
  };

  const cartItems: BookingItem[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const t = tickets.find((item) => item.id === id);
      return t ? { id: t.id, name: t.name, price: t.price, qty } : null;
    })
    .filter((x): x is BookingItem => x !== null);

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const totalCartAmount = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const newBooking: EventBooking = {
      id: `MLG-2027-${Math.floor(1000 + Math.random() * 9000)}`,
      name: guestName.trim(),
      phone: guestPhone.trim(),
      email: guestEmail.trim(),
      notes: guestNotes.trim(),
      items: cartItems,
      total: totalCartAmount,
      status: 'Reserved',
      createdAt: new Date().toISOString(),
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    saveStorage(STORAGE_KEYS.BOOKINGS, updatedBookings);

    setCart({});
    saveStorage(STORAGE_KEYS.CART, {});
    setGuestName('');
    setGuestPhone('');
    setGuestEmail('');
    setGuestNotes('');
    setConfirmedBooking(newBooking);
  };

  const updateBookingStatus = (id: string, status: EventBooking['status']) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
    setBookings(updated);
    saveStorage(STORAGE_KEYS.BOOKINGS, updated);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    saveStorage(STORAGE_KEYS.BOOKINGS, updated);
  };

  const handleAddWalkin = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = tickets.find((t) => t.id === walkinTicketId);
    if (!ticket) return;
    const qty = Math.max(1, walkinQty);
    const newBooking: EventBooking = {
      id: `MLG-2027-${Math.floor(1000 + Math.random() * 9000)}`,
      name: walkinName.trim(),
      phone: walkinPhone.trim(),
      notes: 'Walk-in / Manual entry',
      items: [{ id: ticket.id, name: ticket.name, price: ticket.price, qty }],
      total: ticket.price * qty,
      status: 'Paid',
      createdAt: new Date().toISOString(),
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    saveStorage(STORAGE_KEYS.BOOKINGS, updated);
    setWalkinName('');
    setWalkinPhone('');
    setWalkinQty(1);
    setShowWalkinForm(false);
  };

  const handleExportCsv = () => {
    const headers = ['Booking ID', 'Name', 'Phone', 'Passes', 'Total (INR)', 'Status', 'Created At'];
    const rows = bookings.map((b) => [
      b.id,
      `"${b.name.replace(/"/g, '""')}"`,
      b.phone,
      `"${b.items.map((i) => `${i.qty}x ${i.name}`).join('; ')}"`,
      b.total,
      b.status,
      b.createdAt,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'malgudi-kichchu-2027-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q || b.id.toLowerCase().includes(q) || b.name.toLowerCase().includes(q) || b.phone.includes(q);
    return matchesStatus && matchesQuery;
  });

  const totalPasses = bookings.reduce((s, b) => s + b.items.reduce((acc, i) => acc + i.qty, 0), 0);
  const totalRevenue = bookings.reduce((s, b) => s + b.total, 0);
  const checkedInCount = bookings.filter((b) => b.status === 'Checked In').length;

  return (
    <section
      id="events"
      className="relative py-16 sm:py-24 bg-[#0B0912] text-[#FBF7EE] overflow-hidden border-y border-[#C89B3C]/25"
    >
      {/* Ambient glows */}
      <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-rose-600/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Header + Actions */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MALGUDI EVENTS · NEW YEAR CELEBRATION 2027</span>
            </div>

            <h2 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              KICHCHU <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500">2027</span>
            </h2>
            <p className="text-amber-300 font-semibold text-lg">
              New Beginnings, Beautiful Memories · Dec 31, 2026 (7:00 PM Onwards)
            </p>
            <p className="text-[#FBF7EE]/75 max-w-2xl">
              The destination for your New Year celebration in Shivamogga! Enjoy live entertainment, DJ night &amp; food,
              Glam Ramp Walk by Sai Krupa Fashion Academy, and a grand midnight countdown.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setConfirmedBooking(null);
                  setIsCheckoutOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:brightness-110 text-white font-semibold text-sm shadow-lg shadow-rose-900/30 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Checkout Bag</span>
                <span className="px-2 py-0.5 rounded-full bg-black/30 text-xs font-bold">{totalCartCount}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsOwnerOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-[#FBF7EE] font-semibold text-sm cursor-pointer"
              >
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Event Owner Portal</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-[#FBF7EE]/75 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" /> {venue}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-amber-400" /> 77958 03100 / 82771 65771
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Instagram className="w-4 h-4 text-amber-400" /> @malgudievents_official
              </span>
            </div>
          </div>

          {/* Countdown Card */}
          <div className="lg:col-span-5 bg-white/[0.04] border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-widest text-[#FBF7EE]/65 font-semibold">
                Countdown to Celebration
              </span>
              <Calendar className="w-4 h-4 text-amber-400" />
            </div>
            <div className="grid grid-cols-4 gap-2.5 mb-5">
              {[
                { label: 'Days', val: countdown.days },
                { label: 'Hours', val: countdown.hours },
                { label: 'Mins', val: countdown.mins },
                { label: 'Secs', val: countdown.secs },
              ].map((u) => (
                <div key={u.label} className="bg-black/40 border border-white/10 rounded-xl py-3 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400">{u.val}</div>
                  <div className="text-[11px] text-[#FBF7EE]/60">{u.label}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#FBF7EE]/70 space-y-1.5 border-t border-white/10 pt-4">
              <p><strong className="text-amber-300">Ticket Partner:</strong> Greet. | FYDO</p>
              <p><strong className="text-amber-300">Fashion Partner:</strong> Sai Krupa Fashion Academy</p>
              <p><strong className="text-amber-300">Digital Partner:</strong> KA14 Digitals</p>
            </div>
          </div>
        </div>

        {/* Highlights & Schedule */}
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <h3 className="font-serif-display text-2xl font-bold text-amber-300">Event Highlights</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {HIGHLIGHTS.map((h) => (
                <div key={h.num} className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex gap-3.5">
                  <span className="text-lg font-extrabold text-rose-500">{h.num}</span>
                  <div>
                    <h4 className="font-semibold text-sm">{h.title}</h4>
                    <p className="text-xs text-[#FBF7EE]/65">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-serif-display text-2xl font-bold text-amber-300">Event Schedule (Dec 31)</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {SCHEDULE.map((s) => (
                <div key={s.time} className="p-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400/15 text-amber-300 text-xs font-bold shrink-0">
                    <Clock className="w-3 h-3" /> {s.time}
                  </span>
                  <div>
                    <h4 className="font-semibold text-sm">{s.title}</h4>
                    <p className="text-xs text-[#FBF7EE]/65">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tickets Grid */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif-display text-3xl font-bold">Select Your Passes</h3>
              <p className="text-sm text-[#FBF7EE]/65">
                Add passes to checkout. No payment gateway — reserve now &amp; pay at the venue.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {tickets.map((t) => {
              const qty = cart[t.id] || 0;
              return (
                <div
                  key={t.id}
                  className={`relative rounded-2xl p-5 flex flex-col justify-between gap-4 border ${
                    t.tag === 'Popular'
                      ? 'bg-rose-500/10 border-rose-500/50'
                      : 'bg-white/[0.04] border-white/10'
                  }`}
                >
                  <div>
                    {t.tag && (
                      <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold">
                        {t.tag}
                      </span>
                    )}
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <p className="text-xs text-[#FBF7EE]/65 mt-0.5">{t.subtitle}</p>
                  </div>

                  <div className="text-2xl font-extrabold text-amber-300">{formatINR(t.price)}</div>

                  {t.active ? (
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-white/15 bg-black/30">
                        <button
                          type="button"
                          onClick={() => updateCart(t.id, -1)}
                          className="p-2 hover:bg-white/10 rounded-l-lg cursor-pointer"
                          aria-label={`Decrease ${t.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCart(t.id, 1)}
                          className="p-2 hover:bg-white/10 rounded-r-lg cursor-pointer"
                          aria-label={`Increase ${t.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (qty === 0) updateCart(t.id, 1);
                          setConfirmedBooking(null);
                          setIsCheckoutOpen(true);
                        }}
                        className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                      >
                        {qty > 0 ? 'Checkout' : 'Add'}
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs font-semibold text-rose-400">Currently Sold Out</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Checkout Modal (No Payment Gateway) */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#14111E] border border-white/15 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Kichchu 2027 · Checkout</h3>
                <p className="text-xs text-[#FBF7EE]/60">Reserve your passes (No payment gateway)</p>
              </div>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                aria-label="Close checkout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              {confirmedBooking ? (
                <div className="text-center space-y-4 py-2">
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                  <h4 className="text-xl font-bold">Booking Reserved!</h4>
                  <p className="text-xs text-[#FBF7EE]/70">
                    Show this Booking ID at the {venue} entry counter.
                  </p>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    <span className="block text-[11px] text-[#FBF7EE]/60">Booking Reference</span>
                    <strong className="text-xl text-amber-400">{confirmedBooking.id}</strong>
                  </div>
                  <div className="text-left text-xs bg-black/30 p-3.5 rounded-xl space-y-1 text-[#FBF7EE]/80">
                    <p><strong>Guest:</strong> {confirmedBooking.name} ({confirmedBooking.phone})</p>
                    <p><strong>Passes:</strong> {confirmedBooking.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</p>
                    <p><strong>Payable at Venue:</strong> {formatINR(confirmedBooking.total)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {cartItems.length === 0 ? (
                    <div className="text-center py-6 border border-dashed border-white/15 rounded-xl text-sm text-[#FBF7EE]/60">
                      Your checkout bag is empty. Add passes to continue.
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                        >
                          <div>
                            <div className="font-semibold">{item.name}</div>
                            <div className="text-xs text-[#FBF7EE]/60">
                              {item.qty} × {formatINR(item.price)}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <strong>{formatINR(item.price * item.qty)}</strong>
                            <button
                              type="button"
                              onClick={() => updateCart(item.id, -item.qty)}
                              className="p-1 text-[#FBF7EE]/60 hover:text-rose-400 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                      <div className="flex justify-between items-center pt-3 border-t border-white/10 font-bold">
                        <span>Total Payable at Venue</span>
                        <span className="text-lg text-amber-400">{formatINR(totalCartAmount)}</span>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleCheckoutSubmit} className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs text-[#FBF7EE]/70 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-[#FBF7EE]/70 mb-1">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="10-digit mobile"
                          className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-[#FBF7EE]/70 mb-1">Email (Optional)</label>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:border-rose-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-[#FBF7EE]/70 mb-1">Notes (Optional)</label>
                      <input
                        type="text"
                        value={guestNotes}
                        onChange={(e) => setGuestNotes(e.target.value)}
                        placeholder="e.g., Veg preference, group name"
                        className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm focus:outline-none focus:border-rose-500"
                      />
                    </div>
                    <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/25 text-amber-200 text-xs">
                      No online payment gateway. Confirm your reservation and pay at the venue or via 77958 03100.
                    </div>
                    <button
                      type="submit"
                      disabled={cartItems.length === 0}
                      className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-semibold text-sm cursor-pointer"
                    >
                      Confirm Reservation
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Owner Portal Modal */}
      {isOwnerOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-[#14111E] border border-white/15 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Owner Portal · Malgudi Events</h3>
                <p className="text-xs text-[#FBF7EE]/60">Manage Kichchu 2027 bookings, check-ins, and pass pricing</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOwnerOpen(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
                aria-label="Close owner portal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {!ownerUnlocked ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (pinInput.trim() === OWNER_PIN) {
                      setOwnerUnlocked(true);
                      setPinError(false);
                    } else {
                      setPinError(true);
                    }
                  }}
                  className="max-w-sm mx-auto bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4"
                >
                  <h4 className="font-bold text-lg">Owner Access</h4>
                  <p className="text-xs text-[#FBF7EE]/65">Enter organizer PIN to manage event bookings.</p>
                  <input
                    type="password"
                    required
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter PIN (default: 2027)"
                    className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/15 text-sm"
                  />
                  {pinError && <p className="text-xs text-rose-400">Incorrect PIN. Try 2027.</p>}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm cursor-pointer"
                  >
                    Unlock Portal
                  </button>
                  <p className="text-center text-xs text-[#FBF7EE]/50">Demo PIN: 2027</p>
                </form>
              ) : (
                <div className="space-y-5">
                  {/* Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setOwnerTab('bookings')}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                          ownerTab === 'bookings' ? 'bg-rose-600 text-white' : 'bg-white/5 text-[#FBF7EE]/70'
                        }`}
                      >
                        Bookings
                      </button>
                      <button
                        type="button"
                        onClick={() => setOwnerTab('settings')}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                          ownerTab === 'settings' ? 'bg-rose-600 text-white' : 'bg-white/5 text-[#FBF7EE]/70'
                        }`}
                      >
                        Ticket &amp; Venue Settings
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setShowWalkinForm((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-400/15 text-amber-300 text-xs font-semibold cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" /> Walk-in Booking
                      </button>
                      <button
                        type="button"
                        onClick={handleExportCsv}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 text-xs font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOwnerUnlocked(false);
                          setPinInput('');
                        }}
                        className="px-3 py-2 rounded-lg bg-white/5 text-xs text-[#FBF7EE]/70 cursor-pointer"
                      >
                        Lock
                      </button>
                    </div>
                  </div>

                  {/* KPIs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-xs text-[#FBF7EE]/60">Total Bookings</span>
                      <div className="text-xl font-bold text-amber-400">{bookings.length}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-xs text-[#FBF7EE]/60">Total Passes</span>
                      <div className="text-xl font-bold text-amber-400">{totalPasses}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-xs text-[#FBF7EE]/60">Expected Revenue</span>
                      <div className="text-xl font-bold text-amber-400">{formatINR(totalRevenue)}</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-xs text-[#FBF7EE]/60">Checked In</span>
                      <div className="text-xl font-bold text-amber-400">{checkedInCount}</div>
                    </div>
                  </div>

                  {ownerTab === 'bookings' ? (
                    <div className="space-y-3">
                      {showWalkinForm && (
                        <form
                          onSubmit={handleAddWalkin}
                          className="p-4 rounded-xl bg-white/5 border border-white/10 grid sm:grid-cols-5 gap-2.5"
                        >
                          <input
                            type="text"
                            required
                            value={walkinName}
                            onChange={(e) => setWalkinName(e.target.value)}
                            placeholder="Guest Name"
                            className="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs"
                          />
                          <input
                            type="tel"
                            required
                            value={walkinPhone}
                            onChange={(e) => setWalkinPhone(e.target.value)}
                            placeholder="Phone Number"
                            className="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs"
                          />
                          <select
                            value={walkinTicketId}
                            onChange={(e) => setWalkinTicketId(e.target.value)}
                            className="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs"
                          >
                            {tickets.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.name} ({formatINR(t.price)})
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min={1}
                            max={20}
                            value={walkinQty}
                            onChange={(e) => setWalkinQty(parseInt(e.target.value, 10) || 1)}
                            className="px-3 py-2 rounded-lg bg-black/40 border border-white/15 text-xs"
                          />
                          <button
                            type="submit"
                            className="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                          >
                            Add Walk-in
                          </button>
                        </form>
                      )}

                      <div className="grid sm:grid-cols-3 gap-2.5">
                        <input
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search name, phone, or ID..."
                          className="sm:col-span-2 px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs"
                        />
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs"
                        >
                          <option value="all">All Statuses</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Paid">Paid</option>
                          <option value="Checked In">Checked In</option>
                        </select>
                      </div>

                      <div className="overflow-x-auto border border-white/10 rounded-xl">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-white/5 text-[#FBF7EE]/65">
                            <tr>
                              <th className="p-3">Booking ID</th>
                              <th className="p-3">Guest</th>
                              <th className="p-3">Passes</th>
                              <th className="p-3">Amount</th>
                              <th className="p-3">Status</th>
                              <th className="p-3">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/10">
                            {filteredBookings.map((b) => (
                              <tr key={b.id}>
                                <td className="p-3 font-bold">{b.id}</td>
                                <td className="p-3">
                                  <div>{b.name}</div>
                                  <div className="text-[#FBF7EE]/55">{b.phone}</div>
                                </td>
                                <td className="p-3">{b.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}</td>
                                <td className="p-3 font-bold">{formatINR(b.total)}</td>
                                <td className="p-3">
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                      b.status === 'Checked In'
                                        ? 'bg-emerald-500/20 text-emerald-300'
                                        : b.status === 'Paid'
                                        ? 'bg-blue-500/20 text-blue-300'
                                        : 'bg-amber-400/20 text-amber-300'
                                    }`}
                                  >
                                    {b.status}
                                  </span>
                                </td>
                                <td className="p-3">
                                  <div className="flex gap-1.5">
                                    {b.status === 'Reserved' && (
                                      <button
                                        type="button"
                                        onClick={() => updateBookingStatus(b.id, 'Paid')}
                                        className="px-2 py-1 rounded bg-amber-400/15 text-amber-300 cursor-pointer"
                                      >
                                        Mark Paid
                                      </button>
                                    )}
                                    {b.status !== 'Checked In' && (
                                      <button
                                        type="button"
                                        onClick={() => updateBookingStatus(b.id, 'Checked In')}
                                        className="px-2 py-1 rounded border border-white/15 cursor-pointer"
                                      >
                                        Check In
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => deleteBooking(b.id)}
                                      className="p-1 rounded bg-rose-500/15 text-rose-400 cursor-pointer"
                                      aria-label="Delete booking"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Pass Pricing &amp; Availability</h4>
                        {tickets.map((t) => (
                          <div
                            key={t.id}
                            className="grid grid-cols-3 gap-3 items-center p-3 rounded-xl bg-white/5 border border-white/10 text-xs"
                          >
                            <div>
                              <div className="font-semibold">{t.name}</div>
                              <div className="text-[#FBF7EE]/55">{t.subtitle}</div>
                            </div>
                            <input
                              type="number"
                              value={t.price}
                              onChange={(e) => {
                                const price = Math.max(0, parseInt(e.target.value, 10) || 0);
                                const updated = tickets.map((x) => (x.id === t.id ? { ...x, price } : x));
                                setTickets(updated);
                                saveStorage(STORAGE_KEYS.TICKETS, updated);
                              }}
                              className="px-3 py-2 rounded-lg bg-black/40 border border-white/15"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = tickets.map((x) => (x.id === t.id ? { ...x, active: !x.active } : x));
                                setTickets(updated);
                                saveStorage(STORAGE_KEYS.TICKETS, updated);
                              }}
                              className={`px-3 py-2 rounded-lg font-semibold cursor-pointer ${
                                t.active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                              }`}
                            >
                              {t.active ? 'Active' : 'Sold Out'}
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Venue Label</h4>
                        <input
                          type="text"
                          value={venue}
                          onChange={(e) => {
                            setVenue(e.target.value);
                            saveStorage(STORAGE_KEYS.VENUE, e.target.value);
                          }}
                          className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
