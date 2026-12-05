import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    portalSubtitle: 'Public Distribution System Portal',
    logout: 'Logout',
    signIn: 'Sign In',
    register: 'Register',
    light: 'Light',
    dark: 'Dark',
    workspace: 'Workspace',
    // Sidebar links
    'Dashboard & Analytics': 'Dashboard & Analytics',
    'KYC Verification Queue': 'KYC Verification Queue',
    'Stock Allocation': 'Stock Allocation',
    'Grievance Management': 'Grievance Management',
    'System Settings': 'System Settings',
    'Shop Dashboard': 'Shop Dashboard',
    'e-POS Terminal': 'e-POS Terminal',
    'Inventory Stock': 'Inventory Stock',
    'Expected Bookings': 'Expected Bookings',
    'Dashboard Overview': 'Dashboard Overview',
    'Digital Ration Book': 'Digital Ration Book',
    'Slot Booking': 'Slot Booking',
    'Assisted Complaints': 'Assisted Complaints',
    'Transaction History': 'Transaction History',
    // Consumer Dashboard & Slot Calendar
    cardNumber: 'Card Number',
    head: 'Head',
    updateFingerprint: 'Update Fingerprint',
    registerFingerprint: 'Register Fingerprint',
    viewFullCard: 'View Full Digital Card →',
    assignedShop: 'Assigned Fair Price Shop',
    slotTitle: 'Distribution Date & Slot Booking',
    slotSubtitle: 'Book a guaranteed time slot at',
    selectDate: 'Select Date:',
    activeBookingOn: 'Active Booking on',
    cancelBooking: 'Cancel Booking',
    bookThisSlot: 'Book This Slot',
    slotFull: 'Slot Capacity Full',
    capacity: 'Capacity',
    booked: 'booked',
    open: 'OPEN',
    full: 'FULL',
  },
  hi: {
    portalSubtitle: 'सार्वजनिक वितरण प्रणाली पोर्टल',
    logout: 'लॉगआउट',
    signIn: 'साइन इन',
    register: 'पंजीकरण',
    light: 'लाइट',
    dark: 'डार्क',
    workspace: 'कार्यक्षेत्र',
    // Sidebar links
    'Dashboard & Analytics': 'डैशबोर्ड और विश्लेषण',
    'KYC Verification Queue': 'केवाईसी सत्यापन कतार',
    'Stock Allocation': 'स्टॉक आवंटन',
    'Grievance Management': 'शिकायत प्रबंधन',
    'System Settings': 'सिस्टम सेटिंग्स',
    'Shop Dashboard': 'दुकान डैशबोर्ड',
    'e-POS Terminal': 'ई-पीओएस टर्मिनल',
    'Inventory Stock': 'इन्वेंटरी स्टॉक',
    'Expected Bookings': 'अपेक्षित बुकिंग',
    'Dashboard Overview': 'डैशबोर्ड अवलोकन',
    'Digital Ration Book': 'डिजिटल राशन कार्ड',
    'Slot Booking': 'स्लॉट बुकिंग',
    'Assisted Complaints': 'सहायक शिकायतें',
    'Transaction History': 'लेन-देन इतिहास',
    // Consumer Dashboard & Slot Calendar
    cardNumber: 'कार्ड नंबर',
    head: 'मुखिया',
    updateFingerprint: 'फिंगरप्रिंट अपडेट करें',
    registerFingerprint: 'फिंगरप्रिंट पंजीकृत करें',
    viewFullCard: 'पूरा डिजिटल कार्ड देखें →',
    assignedShop: 'आवंटित उचित मूल्य दुकान',
    slotTitle: 'वितरण तिथि और स्लॉट बुकिंग',
    slotSubtitle: 'गारंटीड समय स्लॉट बुक करें:',
    selectDate: 'तिथि चुनें:',
    activeBookingOn: 'सक्रिय बुकिंग:',
    cancelBooking: 'बुकिंग रद्द करें',
    bookThisSlot: 'यह स्लॉट बुक करें',
    slotFull: 'स्लॉट क्षमता पूर्ण',
    capacity: 'क्षमता',
    booked: 'बुक',
    open: 'खुला',
    full: 'पूर्ण',
  },
};

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => localStorage.getItem('rationsetu_lang') || 'en');

  useEffect(() => {
    localStorage.setItem('rationsetu_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
