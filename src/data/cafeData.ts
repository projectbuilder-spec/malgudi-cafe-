export const CAFE_INFO = {
  name: 'Malenadu Malgudi Cafe',
  alternateName: 'Malgudi Amrutha Chaha',
  locationShort: 'Durgigudi, Shivamogga',
  address: 'WHMC+5P7, Savar Line Road, Durgigudi, Shivamogga, Karnataka 577201',
  phoneDisplay: '+91 73495 50999',
  phoneHref: 'tel:+917349550999',
  whatsappNumber: '917349550999',
  whatsappBaseUrl: 'https://wa.me/917349550999',
  hours: {
    weekdays: 'Monday–Saturday: 6:30 AM – 9:00 PM',
    sunday: 'Sunday: Closed',
  },
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=13.932983,75.571964',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=13.932983,75.571964&z=18&output=embed',
  defaultDailyCups: 13000,
  openHour: 6,
  openMinute: 30,
  closeHour: 21,
  closeMinute: 0,
};

export function getWhatsAppUrl(message?: string): string {
  if (!message) return CAFE_INFO.whatsappBaseUrl;
  return `${CAFE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Historical cumulative baseline predicted from 2021 (3,000/day) through 2026 (13,000/day)
 * across Mon-Sat working days (~313 days/year) up to yesterday.
 */
const HISTORICAL_CUPS_BASELINE =
  3000 * 313 + // 2021
  3817 * 313 + // 2022
  4856 * 313 + // 2023
  6177 * 313 + // 2024
  7858 * 313 + // 2025
  13000 * 307; // 2026 up to Dec 24

export interface LiveCounterStats {
  isOpen: boolean;
  statusLabel: string;
  statusReason: string;
  cupsSoldToday: number;
  cumulativeTotalCups: number;
  cupsPerMinute: number;
  dailyTarget: number;
  progressPct: number;
  secondsPerCup: number;
  istTimeFormatted: string;
  istDayName: string;
}

export function getLiveCafeCounterStats(
  dailyTarget: number = CAFE_INFO.defaultDailyCups,
  now: Date = new Date()
): LiveCounterStats {
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);

  const dayOfWeek = istDate.getDay();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const istDayName = dayNames[dayOfWeek];

  const istTimeFormatted = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const openSeconds = (CAFE_INFO.openHour * 60 + CAFE_INFO.openMinute) * 60; // 6:30 AM
  const closeSeconds = (CAFE_INFO.closeHour * 60 + CAFE_INFO.closeMinute) * 60; // 9:00 PM
  const totalWorkingSeconds = closeSeconds - openSeconds; // 52,200s (14.5 hrs = 870 mins)
  const secondsPerCup = totalWorkingSeconds / Math.max(1, dailyTarget);
  const cupsPerMinute = Number((dailyTarget / (totalWorkingSeconds / 60)).toFixed(1));

  const currentSeconds =
    istDate.getHours() * 3600 + istDate.getMinutes() * 60 + istDate.getSeconds();

  if (dayOfWeek === 0) {
    return {
      isOpen: false,
      statusLabel: 'Closed Today (Sunday)',
      statusReason: 'Reopens Monday at 6:30 AM IST • Weekday pace: 13,000 cups/day',
      cupsSoldToday: 0,
      cumulativeTotalCups: HISTORICAL_CUPS_BASELINE,
      cupsPerMinute: 0,
      dailyTarget,
      progressPct: 0,
      secondsPerCup,
      istTimeFormatted,
      istDayName,
    };
  }

  if (currentSeconds < openSeconds) {
    return {
      isOpen: false,
      statusLabel: 'Opening Soon (6:30 AM)',
      statusReason: 'Live counter starts at 6:30 AM IST when the first kettle boils',
      cupsSoldToday: 0,
      cumulativeTotalCups: HISTORICAL_CUPS_BASELINE,
      cupsPerMinute: 0,
      dailyTarget,
      progressPct: 0,
      secondsPerCup,
      istTimeFormatted,
      istDayName,
    };
  }

  if (currentSeconds >= closeSeconds) {
    return {
      isOpen: false,
      statusLabel: 'Closed for Today (9:00 PM)',
      statusReason: `Today's ${dailyTarget.toLocaleString('en-IN')}-cup daily pace completed! Reopens 6:30 AM`,
      cupsSoldToday: dailyTarget,
      cumulativeTotalCups: HISTORICAL_CUPS_BASELINE + dailyTarget,
      cupsPerMinute: 0,
      dailyTarget,
      progressPct: 100,
      secondsPerCup,
      istTimeFormatted,
      istDayName,
    };
  }

  const elapsedSeconds = currentSeconds - openSeconds;
  const cupsSoldToday = Math.min(
    dailyTarget,
    Math.floor((elapsedSeconds / totalWorkingSeconds) * dailyTarget)
  );
  const progressPct = Math.min(100, (cupsSoldToday / dailyTarget) * 100);

  return {
    isOpen: true,
    statusLabel: 'Open Now • Brewing Live',
    statusReason: `~${cupsPerMinute} cups/min (+1 cup every ${secondsPerCup.toFixed(1)}s) from 6:30 AM – 9:00 PM IST`,
    cupsSoldToday,
    cumulativeTotalCups: HISTORICAL_CUPS_BASELINE + cupsSoldToday,
    cupsPerMinute,
    dailyTarget,
    progressPct,
    secondsPerCup,
    istTimeFormatted,
    istDayName,
  };
}

export interface MenuItem {
  id: string;
  name: string;
  kannadaName?: string;
  price: number;
  description: string;
  image: string;
  popular?: boolean;
  tag?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  kannadaTitle?: string;
  subtitle: string;
  badge: string;
  items: MenuItem[];
}

export const INITIAL_MENU: MenuCategory[] = [
  {
    id: 'specialty-tea',
    title: 'Specialty Tea',
    kannadaTitle: 'ಚಹಾ-ಗಳು | Chaha-Galu',
    subtitle: 'Slow-brewed Malnad blends with fresh milk, ginger, jaggery & aromatic spices.',
    badge: 'Signature Brews',
    items: [
      {
        id: 'malgudi-tea',
        name: 'Malgudi Tea',
        kannadaName: 'ಮಾಲ್ಗುಡಿ ಚಹಾ',
        price: 12,
        description: 'Our signature Malnad amrutha chaha — rich, comforting and freshly brewed.',
        image: '/images/menu/malgudi-tea.jpg',
        popular: true,
        tag: 'Bestseller',
      },
      {
        id: 'ginger-tea',
        name: 'Ginger Tea',
        kannadaName: 'ಶುಂಠಿ ಚಹಾ',
        price: 20,
        description: 'Freshly crushed ginger simmered with Malnad tea leaves.',
        image: '/images/menu/ginger-tea.jpg',
      },
      {
        id: 'jaggery-tea',
        name: 'Jaggery Tea',
        kannadaName: 'ಬೆಲ್ಲದ ಚಹಾ',
        price: 20,
        description: 'Traditional Karnataka bella chai sweetened naturally with organic jaggery.',
        image: '/images/menu/jaggery-tea.jpg',
      },
      {
        id: 'malgudi-kashaya',
        name: 'Malgudi Kashaya',
        kannadaName: 'ಮಾಲ್ಗುಡಿ ಕಷಾಯ',
        price: 25,
        description: 'Warming Malnad herbal spice decoction crafted for wellness.',
        image: '/images/menu/malgudi-kashaya.jpg',
      },
      {
        id: 'lemon-masala-tea',
        name: 'Lemon Masala Tea',
        kannadaName: 'ಲೆಮನ್ ಮಸಾಲಾ ಚಹಾ',
        price: 20,
        description: 'Zesty lemon infusion balanced with warming Indian spices.',
        image: '/images/menu/lemon-masala-tea.png',
      },
      {
        id: 'honey-lemon-masala',
        name: 'Honey Lemon Masala',
        kannadaName: 'ಹನಿ ಲೆಮನ್ ಮಸಾಲಾ',
        price: 25,
        description: 'Golden honey, tangy lemon and aromatic spice blend.',
        image: '/images/menu/honey-lemon-masala.jpg',
      },
      {
        id: 'ginger-lemon-masala',
        name: 'Ginger Lemon Masala',
        kannadaName: 'ಶುಂಠಿ ಲೆಮನ್ ಮಸಾಲಾ',
        price: 25,
        description: 'Refreshing immunity-boosting ginger, lemon and spice infusion.',
        image: '/images/menu/ginger-lemon-masala.jpg',
      },
      {
        id: 'lemon-tea',
        name: 'Lemon Tea',
        kannadaName: 'ಲೆಮನ್ ಚಹಾ',
        price: 15,
        description: 'Crisp, light black tea brightened with fresh lemon juice.',
        image: '/images/menu/lemon-tea.jpg',
      },
      {
        id: 'black-tea',
        name: 'Black Tea',
        kannadaName: 'ಬ್ಲಾಕ್ ಚಹಾ',
        price: 15,
        description: 'Pure, brisk single-origin tea liquor without milk.',
        image: '/images/menu/black-tea.jpg',
      },
      {
        id: 'green-tea',
        name: 'Green Tea',
        kannadaName: 'ಗ್ರೀನ್ ಚಹಾ',
        price: 20,
        description: 'Delicate, antioxidant-rich steamed green tea.',
        image: '/images/menu/green-tea.png',
      },
    ],
  },
  {
    id: 'traditional-coffee',
    title: 'Traditional Coffee',
    kannadaTitle: 'ಕಾಪಿ-ಗಳು | Kaapi-Galu',
    subtitle: 'Authentic South Indian filter kaapi & comforting Malnad coffee classics.',
    badge: 'Filter Kaapi',
    items: [
      {
        id: 'filter-coffee',
        name: 'Filter Coffee',
        kannadaName: 'ಚಿಕ್ಕ ಫಿಲ್ಟರ್ ಕಾಪಿ',
        price: 15,
        description: 'Classic frothy Karnataka filter kaapi brewed from freshly ground beans.',
        image: '/images/menu/filter-coffee.jpg',
        popular: true,
        tag: 'Popular',
      },
      {
        id: 'large-filter-coffee',
        name: 'Large Filter Coffee',
        kannadaName: 'ದೊಡ್ಡ ಫಿಲ್ಟರ್ ಕಾಪಿ',
        price: 20,
        description: 'Generous serving of traditional frothy South Indian filter coffee.',
        image: '/images/menu/large-filter-coffee.jpg',
      },
      {
        id: 'ginger-coffee',
        name: 'Ginger Coffee',
        kannadaName: 'ಶುಂಠಿ ಕಾಪಿ',
        price: 20,
        description: 'Aromatic filter coffee infused with soothing fresh ginger.',
        image: '/images/menu/ginger-coffee.jpg',
        popular: true,
        tag: 'Malnad Classic',
      },
      {
        id: 'jaggery-coffee',
        name: 'Jaggery Coffee',
        kannadaName: 'ಬೆಲ್ಲದ ಕಾಪಿ',
        price: 25,
        description: 'Earthy, wholesome coffee sweetened with traditional bella (jaggery).',
        image: '/images/menu/jaggery-coffee.jpg',
        popular: true,
        tag: 'House Special',
      },
      {
        id: 'black-coffee',
        name: 'Black Coffee',
        kannadaName: 'ಬ್ಲಾಕ್ ಕಾಪಿ',
        price: 15,
        description: 'Bold, aromatic decoction served black.',
        image: '/images/menu/black-coffee.jpg',
      },
      {
        id: 'chocolate-coffee',
        name: 'Chocolate Coffee',
        kannadaName: 'ಚಾಕೋಲೇಟ್ ಕಾಪಿ',
        price: 20,
        description: 'Velvety cocoa blended into hot Karnataka coffee.',
        image: '/images/menu/chocolate-coffee.png',
      },
    ],
  },
  {
    id: 'flavoured-tea',
    title: 'Flavoured & Herbal Tea',
    kannadaTitle: 'ಫ್ಲೇವರ್-ಮ್ಯಾಜಿಕ್ & ಹರ್ಬಲ್-ಚಹಾ',
    subtitle: 'Playful aromatic infusions and botanical herbal teas brewed fresh to order.',
    badge: 'Flavor Magic',
    items: [
      {
        id: 'pan-tea',
        name: 'Pan Tea',
        kannadaName: 'ಪಾನ್ ಚಹಾ',
        price: 25,
        description: 'Refreshing betel-leaf & gulkand notes in creamy hot chai.',
        image: '/images/menu/pan-tea.png',
        popular: true,
        tag: 'Crowd Favourite',
      },
      {
        id: 'chocolate-tea',
        name: 'Chocolate Tea',
        kannadaName: 'ಚಾಕೋಲೇಟ್ ಚಹಾ',
        price: 25,
        description: 'Rich cocoa blended with velvety Malgudi chai.',
        image: '/images/menu/chocolate-tea.png',
        popular: true,
        tag: 'Popular',
      },
      {
        id: 'rose-tea',
        name: 'Rose Tea',
        kannadaName: 'ರೋಸ್ ಚಹಾ',
        price: 20,
        description: 'Fragrant rose-infused milk tea with a delicate floral finish.',
        image: '/images/menu/rose-tea.jpg',
      },
      {
        id: 'vanilla-tea',
        name: 'Vanilla Tea',
        kannadaName: 'ವೆನಿಲ್ಲಾ ಚಹಾ',
        price: 20,
        description: 'Smooth, aromatic vanilla-kissed chai.',
        image: '/images/menu/vanilla-tea.png',
      },
      {
        id: 'hibiscus-tea',
        name: 'Hibiscus Tea',
        kannadaName: 'ದಾಸವಾಳ ಚಹಾ',
        price: 25,
        description: 'Ruby-red botanical dasavala herbal infusion.',
        image: '/images/menu/hibiscus-tea.jpg',
      },
      {
        id: 'blue-tea',
        name: 'Blue Tea',
        kannadaName: 'ಬ್ಲೂ ಚಹಾ',
        price: 25,
        description: 'Vibrant butterfly-pea flower herbal tea.',
        image: '/images/menu/blue-tea.png',
      },
      {
        id: 'tulasi-tea',
        name: 'Tulasi Tea',
        kannadaName: 'ತುಳಸಿ ಚಹಾ',
        price: 25,
        description: 'Soothing holy basil herbal brew.',
        image: '/images/menu/tulasi-tea.jpg',
      },
      {
        id: 'kashmiri-kahwa',
        name: 'Kashmiri Kahwa Tea',
        kannadaName: 'ಕಾಶ್ಮೀರಿ ಕಹ್ವಾ ಚಹಾ',
        price: 25,
        description: 'Fragrant spiced green tea with saffron & almond notes.',
        image: '/images/menu/kashmiri-kahwa.jpg',
      },
    ],
  },
  {
    id: 'sandwiches',
    title: 'Sandwiches',
    subtitle: 'Freshly grilled 100% vegetarian café sandwiches with spiced fillings.',
    badge: '100% Veg',
    items: [
      {
        id: 'paneer-sandwich',
        name: 'Paneer Sandwich',
        price: 80,
        description: 'Grilled sandwich stuffed with spiced Malnad-style paneer & crisp veggies.',
        image: '/images/menu/paneer-sandwich.jpg',
        popular: true,
        tag: 'Popular',
      },
      {
        id: 'veg-cheese-sandwich',
        name: 'Veg Cheese Grilled Sandwich',
        price: 70,
        description: 'Golden toasted bread with fresh garden veggies, green chutney & melted cheese.',
        image: '/images/menu/veg-cheese-sandwich.jpg',
      },
      {
        id: 'corn-cheese-sandwich',
        name: 'Sweet Corn Cheese Sandwich',
        price: 75,
        description: 'Creamy sweet corn and herbs grilled to golden perfection.',
        image: '/images/menu/corn-cheese-sandwich.jpg',
      },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers',
    subtitle: 'Crispy vegetarian patties, zesty sauces & soft toasted buns.',
    badge: 'Hot & Crispy',
    items: [
      {
        id: 'chilli-garlic-burger',
        name: 'Chilli Garlic Burger',
        price: 70,
        description: 'Crispy veg patty tossed with bold chilli-garlic glaze and fresh slaw.',
        image: '/images/menu/chilli-garlic-burger.jpg',
        popular: true,
        tag: 'Popular',
      },
      {
        id: 'classic-veg-burger',
        name: 'Classic Malgudi Veg Burger',
        price: 60,
        description: 'Herb-spiced vegetable patty with house sauce and crunchy lettuce.',
        image: '/images/menu/classic-veg-burger.png',
      },
      {
        id: 'paneer-tikka-burger',
        name: 'Paneer Tikka Burger',
        price: 85,
        description: 'Grilled spiced paneer slab with mint mayo in a toasted bun.',
        image: '/images/menu/paneer-tikka-burger.jpg',
      },
    ],
  },
  {
    id: 'fries',
    title: 'Fries',
    subtitle: 'Golden, crisp-fried potato fries seasoned fresh for sharing.',
    badge: 'Snack Time',
    items: [
      {
        id: 'peri-peri-fries',
        name: 'Peri-Peri Fries',
        price: 70,
        description: 'Crispy golden fries dusted with zesty peri-peri spice.',
        image: '/images/menu/peri-peri-fries.png',
        popular: true,
        tag: 'Popular',
      },
      {
        id: 'classic-salted-fries',
        name: 'Classic Salted Fries',
        price: 60,
        description: 'Lightly salted crisp potato fries served hot.',
        image: '/images/menu/classic-salted-fries.jpg',
      },
      {
        id: 'cheese-loaded-fries',
        name: 'Cheesy Masala Fries',
        price: 85,
        description: 'Crispy fries drizzled with warm cheese sauce and café spices.',
        image: '/images/menu/cheese-loaded-fries.jpg',
      },
    ],
  },
  {
    id: 'vegetarian-snacks',
    title: 'Vegetarian Snacks',
    kannadaTitle: 'ತಿಂಡಿ-ಮಂಟಪ | Snacks-Corner',
    subtitle: 'Beloved Karnataka tea-time companions — buns, vadas, samosas & biscuits.',
    badge: 'Tea-Time Classics',
    items: [
      {
        id: 'maddur-vada',
        name: 'Maddur Vada',
        kannadaName: 'ಮದ್ದೂರ್ ವಡೆ',
        price: 20,
        description: 'Crispy, savoury onion-semolina Karnataka classic.',
        image: '/images/menu/maddur-vada.jpg',
        tag: 'Karnataka Classic',
      },
      {
        id: 'samosa',
        name: 'Samosa',
        kannadaName: 'ಸಮೋಸ',
        price: 20,
        description: 'Flaky golden pastry filled with spiced potato & peas.',
        image: '/images/menu/samosa.jpg',
      },
      {
        id: 'bun-butter',
        name: 'Bun with Butter',
        kannadaName: 'ಬನ್ ವಿತ್ ಬಟರ್',
        price: 30,
        description: 'Soft bakery bun generously layered with fresh butter.',
        image: '/images/menu/bun-butter.jpg',
      },
      {
        id: 'gulkan-bun-butter',
        name: 'Gulkan Bun with Butter',
        kannadaName: 'ಗುಲ್ಕನ್ ಬನ್ ವಿತ್ ಬಟರ್',
        price: 40,
        description: 'Sweet rose-petal gulkand & butter inside a soft warm bun.',
        image: '/images/menu/gulkan-bun-butter.jpg',
      },
      {
        id: 'peanut-masala-bun',
        name: 'Peanut Masala Bun',
        kannadaName: 'ಶೇಂಗಾ ಮಸಾಲ ಬನ್',
        price: 40,
        description: 'Crunchy spiced peanuts & masala tucked into a fresh bun.',
        image: '/images/menu/peanut-masala-bun.jpg',
      },
      {
        id: 'khara-biscuit',
        name: 'Khara / Ragi / Coconut Biscuit',
        kannadaName: 'ಖಾರ / ರಾಗಿ / ಕೊಬ್ರಿ ಬಿಸ್ಕತ್',
        price: 7,
        description: 'Crisp bakery biscuits made to dip into hot Malgudi Tea (₹5–₹7).',
        image: '/images/menu/khara-biscuit.jpg',
      },
    ],
  },
];
