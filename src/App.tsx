import { useEffect, useState } from 'react';
import { CAFE_INFO, INITIAL_MENU, MenuCategory } from './data/cafeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionSection } from './components/MissionSection';
import { SpaceCollageSection } from './components/SpaceCollageSection';
import { GrowBusinessBanner } from './components/GrowBusinessBanner';
import { CategoryShowcaseStrip } from './components/CategoryShowcaseStrip';
import { DailyChaiCounter } from './components/DailyChaiCounter';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { MetricsWaveBand } from './components/MetricsWaveBand';
import { Footer } from './components/Footer';
import { FloatingConversionBar } from './components/FloatingConversionBar';
import { AdminModal } from './components/AdminModal';
import { FranchiseEnquiryModal } from './components/FranchiseEnquiryModal';
import { MenuModal } from './components/MenuModal';
import { EventSection } from './components/EventSection';

const DAILY_CUPS_STORAGE_KEY = 'malenadu_daily_cups_v3';
const MENU_STORAGE_KEY = 'malenadu_menu_v3';
const POPUP_SESSION_KEY = 'malenadu_counter_popup_seen_v3';

export function App() {
  const [dailyCups, setDailyCups] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(DAILY_CUPS_STORAGE_KEY);
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return CAFE_INFO.defaultDailyCups;
  });

  const [menu, setMenu] = useState<MenuCategory[]>(() => {
    try {
      const saved = localStorage.getItem(MENU_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MenuCategory[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_MENU;
  });

  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFranchiseOpen, setIsFranchiseOpen] = useState(false);
  const [isCounterPopupOpen, setIsCounterPopupOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_SESSION_KEY)) return;
    } catch {
      // ignore
    }

    const timer = window.setTimeout(() => {
      setIsCounterPopupOpen(true);
      try {
        sessionStorage.setItem(POPUP_SESSION_KEY, '1');
      } catch {
        // ignore
      }
    }, 1200);

    return () => window.clearTimeout(timer);
  }, []);

  const openCategoryInMenu = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setIsMenuOpen(true);
  };

  const handleUpdateDailyCups = (value: number) => {
    setDailyCups(value);
    try {
      localStorage.setItem(DAILY_CUPS_STORAGE_KEY, String(value));
    } catch {
      // ignore
    }
  };

  const handleResetDailyCups = () => {
    setDailyCups(CAFE_INFO.defaultDailyCups);
    try {
      localStorage.removeItem(DAILY_CUPS_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleUpdatePrice = (categoryId: string, itemId: string, newPrice: number) => {
    setMenu((prev) => {
      const updated = prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, price: newPrice } : item
              ),
            }
          : cat
      );
      try {
        localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleResetMenu = () => {
    setMenu(INITIAL_MENU);
    try {
      localStorage.removeItem(MENU_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE]">
      <Navbar
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenFranchise={() => setIsFranchiseOpen(true)}
        onOpenMenu={() => openCategoryInMenu('all')}
      />
      <main className="flex-1">
        <HeroSection
          dailyCups={dailyCups}
          onOpenCounterPopup={() => setIsCounterPopupOpen(true)}
          onOpenFranchise={() => setIsFranchiseOpen(true)}
          onOpenMenu={() => openCategoryInMenu('all')}
        />
        <MissionSection />
        <SpaceCollageSection />
        <GrowBusinessBanner onOpenFranchise={() => setIsFranchiseOpen(true)} />
        <CategoryShowcaseStrip
          onOpenCategoryInMenu={openCategoryInMenu}
          onOpenFranchise={() => setIsFranchiseOpen(true)}
        />
        <DailyChaiCounter
          dailyCups={dailyCups}
          isPopupOpen={isCounterPopupOpen}
          onClosePopup={() => setIsCounterPopupOpen(false)}
          onOpenPopup={() => setIsCounterPopupOpen(true)}
        />
        <EventSection />
        <GallerySection />
        <ContactSection />
        <MetricsWaveBand dailyCups={dailyCups} />
      </main>
      <Footer
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenCategoryInMenu={openCategoryInMenu}
        onOpenFranchise={() => setIsFranchiseOpen(true)}
      />
      <FloatingConversionBar />
      <FranchiseEnquiryModal
        isOpen={isFranchiseOpen}
        onClose={() => setIsFranchiseOpen(false)}
      />
      <MenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        menu={menu}
        activeCategoryId={activeCategoryId}
        onSelectCategory={setActiveCategoryId}
      />
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        dailyCups={dailyCups}
        onUpdateDailyCups={handleUpdateDailyCups}
        onResetDailyCups={handleResetDailyCups}
        menu={menu}
        onUpdatePrice={handleUpdatePrice}
        onResetMenu={handleResetMenu}
      />
    </div>
  );
}

export default App;
