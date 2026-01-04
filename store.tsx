
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Product, Order, OrderStatus, SiteSettings, HomeSection, Courier, ShippingArea, PaymentGateway, PaymentMethodType, Category } from './types';

interface AppContextType {
  user: User | null;
  users: User[];
  setUser: (user: User | null) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  registerUser: (userData: Partial<User>) => void;
  updateAdminProfile: (profile: Partial<User>) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  categories: Category[];
  setCategories: (cats: Category[]) => void;
  addCategory: (cat: Category) => void;
  removeCategory: (id: string) => void;
  addProduct: (product: Product) => void;
  editProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, courierInfo?: { name: string, trackingId: string }) => void;
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
  login: (email: string, pass: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Updated key for production deployment
const STORAGE_KEY = 'lexonac_v10_prod_v2_site_details';

const INITIAL_STATE = {
  users: [
    {
      id: 'u-admin',
      name: 'অ্যাডমিন મહેદી',
      email: 'admin',
      password: 'admin',
      role: UserRole.ADMIN,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
    }
  ],
  products: [],
  categories: [
    { id: 'c-1', name: 'থিম', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400' },
    { id: 'c-2', name: 'প্লাগইন', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400' },
    { id: 'c-3', name: 'ই-বুক', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400' },
    { id: 'c-4', name: 'ইলেকট্রনিক্স', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400' }
  ],
  orders: [],
  settings: {
    siteName: 'LEXONAC',
    logoUrl: '',
    primaryColorFrom: '#0ea5e9',
    primaryColorTo: '#6366f1',
    productsSectionTitle: 'জনপ্রিয় প্রোডাক্টসমূহ',
    footerIntro: 'Digital Solutions | Creative Designs | Based in Bangladesh',
    whatsappNumber: '+880 1307-676697',
    location: 'নীলফামারী, বাংলাদেশ',
    email: 'support@lexonac.com',
    facebookUrl: 'https://www.facebook.com/lexonac',
    socialMedia: [],
    seo: {
      title: 'LEXONAC - প্রিমিয়াম ডিজিটাল মার্কেটপ্লেস',
      description: 'সেরা ওয়ার্ডপ্রেস থিম এবং প্লাগইন সোর্স।',
      keywords: 'ecommerce, digital products, bangladesh, wordpress, plugins',
      faviconUrl: ''
    },
    paymentGateways: [
      { id: 'pg-1', name: 'bKash', type: PaymentMethodType.MANUAL, logo: 'https://www.logo.wine/a/logo/BKash/BKash-Icon-Logo.wine.svg', accountNumber: '01307676697', instructions: 'সেন্ড মানি করুন', isActive: true },
      { id: 'pg-2', name: 'Nagad', type: PaymentMethodType.MANUAL, logo: 'https://download.logo.wine/logo/Nagad/Nagad-Vertical-Logo.wine.png', accountNumber: '01307676697', instructions: 'সেন্ড মানি করুন', isActive: true }
    ],
    couriers: [
      { id: 'c-1', name: 'Steadfast Courier', isActive: true, apiKey: '', apiSecret: '' },
      { id: 'c-2', name: 'Pathao Courier', isActive: false, apiKey: '', apiSecret: '' }
    ],
    shippingAreas: [
      { id: 'sa-1', name: 'ঢাকার ভেতরে', cost: 60 },
      { id: 'sa-2', name: 'ঢাকার বাইরে', cost: 120 }
    ],
    aboutTitle: 'আমাদের সম্পর্কে',
    aboutImage: 'https://picsum.photos/seed/about/800/600',
    aboutContent: '<p>স্বাগতম LEXONAC-এ। আমরা মানসম্মত ডিজিটাল সমাধান প্রদানে প্রতিশ্রুতিবদ্ধ।</p>',
    homeSections: [
      {
        id: 's-1',
        type: 'hero',
        title: 'আপনার ডিজিটাল সাফল্যের সঙ্গী',
        subtitle: 'প্রিমিয়াম ডিজিটাল প্রোডাক্ট এবং সলিউশন - সব এক প্ল্যাটফর্মে।',
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200',
        imageOpacity: 0.3,
        buttonText: 'এখনই কিনুন',
        buttonLink: '/products'
      },
      { id: 's-2', type: 'categories', title: 'ক্যাটাগরি সমূহ' },
      { id: 's-3', type: 'trending', title: 'সেরা বিক্রিত পণ্য' },
      { id: 's-4', type: 'offer', title: 'বিশেষ অফার!', subtitle: 'আমাদের সকল ডিজিটাল কোর্সে ৩০% পর্যন্ত ছাড়!', image: 'https://images.unsplash.com/photo-1523240715639-963c9a0b4740?w=800', imageOpacity: 0.4, buttonText: 'অফারটি দেখুন', buttonLink: '/products' },
      { id: 's-5', type: 'all', title: 'সবগুলো প্রোডাক্ট' }
    ],
    showNewsletter: true,
    copyrightText: '© ২০২৪ LEXONAC. সর্বস্বত্ব সংরক্ষিত।'
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.style.setProperty('--primary-from', state.settings.primaryColorFrom);
    document.documentElement.style.setProperty('--primary-to', state.settings.primaryColorTo);
    document.title = state.settings.seo.title;
  }, [state]);

  const login = (email: string, pass: string): boolean => {
    const foundUser = state.users.find((u: User) => u.email === email && u.password === pass);
    if (foundUser) {
      setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const registerUser = (userData: Partial<User>) => {
    const newUser = {
      id: 'u-' + Date.now(),
      role: UserRole.CUSTOMER,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      createdAt: new Date().toISOString(),
      ...userData
    } as User;
    setState((prev: any) => ({ ...prev, users: [...prev.users, newUser] }));
    setCurrentUser(newUser);
  };

  const updateUser = (id: string, data: Partial<User>) => {
    setState((prev: any) => ({
      ...prev,
      users: prev.users.map((u: User) => u.id === id ? { ...u, ...data } : u)
    }));
    if (currentUser?.id === id) setCurrentUser(curr => curr ? ({ ...curr, ...data }) : null);
  };

  const deleteUser = (id: string) => {
    setState((prev: any) => ({ ...prev, users: prev.users.filter((u: User) => u.id !== id) }));
  };

  const updateAdminProfile = (profile: Partial<User>) => {
    setState((prev: any) => ({
      ...prev,
      users: prev.users.map((u: User) => u.role === UserRole.ADMIN ? { ...u, ...profile } : u)
    }));
    if (currentUser?.role === UserRole.ADMIN) setCurrentUser(curr => curr ? ({ ...curr, ...profile }) : null);
  };

  const addCategory = (cat: Category) => {
    setState((prev: any) => ({ ...prev, categories: [...prev.categories, cat] }));
  };

  const removeCategory = (id: string) => {
    setState((prev: any) => ({ ...prev, categories: prev.categories.filter((c: Category) => c.id !== id) }));
  };

  const addProduct = (product: Product) => {
    setState((prev: any) => ({ ...prev, products: [product, ...prev.products] }));
  };

  const editProduct = (id: string, data: Partial<Product>) => {
    setState((prev: any) => ({
      ...prev,
      products: prev.products.map((p: Product) => p.id === id ? { ...p, ...data } : p)
    }));
  };

  const deleteProduct = (id: string) => {
    setState((prev: any) => ({ ...prev, products: prev.products.filter((p: Product) => p.id !== id) }));
  };

  const addOrder = (order: Order) => {
    setState((prev: any) => ({ ...prev, orders: [order, ...prev.orders] }));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, courierInfo?: { name: string, trackingId: string }) => {
    setState((prev: any) => ({
      ...prev,
      orders: prev.orders.map((o: Order) => 
        o.id === orderId ? { 
          ...o, 
          status, 
          courierName: courierInfo?.name || o.courierName,
          courierTrackingId: courierInfo?.trackingId || o.courierTrackingId 
        } : o
      )
    }));
  };

  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setState((prev: any) => ({ ...prev, settings: { ...prev.settings, ...newSettings } }));
  };

  return (
    <AppContext.Provider value={{
      user: currentUser, users: state.users, setUser: setCurrentUser, registerUser, updateUser, deleteUser, updateAdminProfile,
      products: state.products, setProducts: (p) => setState((s:any)=>({...s, products:p})),
      categories: state.categories, setCategories: (cats) => setState((s:any)=>({...s, categories: cats})),
      addCategory, removeCategory, addProduct, editProduct, deleteProduct,
      orders: state.orders, addOrder, updateOrderStatus,
      settings: state.settings, updateSettings, login
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
