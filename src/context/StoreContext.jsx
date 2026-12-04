import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  FONT_PAIRINGS,
  PRODUCTS as INITIAL_PRODUCTS,
  THEME_PALETTES,
} from '../data/catalog';

const StoreContext = createContext(null);

const INITIAL_BAG = [
  {
    key: 'petal-dewdrop-pendant__18K Gold Plated__18 inches',
    productId: 'petal-dewdrop-pendant',
    finish: '18K Gold Plated',
    length: '18 inches',
    qty: 1,
  },
  {
    key: "meadow-whisper-bangle__Medium (2.4)__Baby's Breath & Gold",
    productId: 'meadow-whisper-bangle',
    finish: 'Medium (2.4)',
    length: "Baby's Breath & Gold",
    qty: 1,
  },
];

const INITIAL_WISHLIST = [
  'ethereal-dewdrop-dangler',
  'dewdrop-illusion-web-necklace',
  'azure-droplet-chandelier',
];

const INITIAL_ORDERS = [
  {
    id: 'SCR-2026-4108',
    date: '28 Nov 2026',
    status: 'Delivered • Insured Courier',
    customerName: 'Ananya Sen',
    total: 2499,
    paymentMethod: 'UPI Instant Pay',
    address: '14 Palm Grove, Bandra West, Mumbai 400050',
    items: [
      {
        name: 'Petal & Dewdrop Pendant',
        variant: '18K Gold Plated • 18 inches',
        qty: 1,
        price: 2499,
        image: '/images/petal-dewdrop-pendant.jpg',
      },
    ],
  },
  {
    id: 'SCR-2026-4192',
    date: '02 Dec 2026',
    status: 'In Transit • BlueDart Insured',
    customerName: 'Meera Rao',
    total: 4499,
    paymentMethod: 'Credit / Debit Card',
    address: '82 Indiranagar 12th Main, Bengaluru 560038',
    items: [
      {
        name: 'Dewdrop Illusion Bib Necklace',
        variant: '18K Gold Plated • 18 inches',
        qty: 1,
        price: 4499,
        image: '/images/hero-bib-necklace.png',
      },
    ],
  },
];

const INITIAL_PROMOS = [
  { code: 'NATUREFIRST', type: 'flat', value: 500, active: true, label: '₹500 off Welcome Perk' },
  { code: 'ATELIER10', type: 'percent', value: 10, active: true, label: '10% off Seasonal Drop' },
];

const INITIAL_BESPOKE = [
  {
    id: 'BSP-2026-104',
    customerName: 'Kavya Nair',
    email: 'kavya.nair@example.com',
    jewelType: 'pendant',
    finish: '18K Gold Plated',
    botanicalNotes: 'Preserve two white roses from wedding varmala with subtle 24K gold flakes.',
    status: 'Pressing Botanicals',
    createdAt: '01 Dec 2026',
  },
];

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { screen: 'home', param: null };
  const [screen, param] = raw.split('/');
  return { screen: screen || 'home', param: param || null };
}

const ADMIN_EMAIL = 'anbarasanc032005@gmail.com';
const ADMIN_PASS = '8098149927';

export function StoreProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_auth');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [history, setHistory] = useState(() => [parseHashRoute()]);

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_products_v3');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [bag, setBag] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_bag');
      return saved ? JSON.parse(saved) : INITIAL_BAG;
    } catch {
      return INITIAL_BAG;
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_wishlist');
      return saved ? JSON.parse(saved) : INITIAL_WISHLIST;
    } catch {
      return INITIAL_WISHLIST;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [promos, setPromos] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_promos');
      return saved ? JSON.parse(saved) : INITIAL_PROMOS;
    } catch {
      return INITIAL_PROMOS;
    }
  });

  const [bespokeRequests, setBespokeRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('scribbiles_bespoke');
      return saved ? JSON.parse(saved) : INITIAL_BESPOKE;
    } catch {
      return INITIAL_BESPOKE;
    }
  });

  const [giftNoteEnabled, setGiftNoteEnabled] = useState(true);
  const [giftNoteText, setGiftNoteText] = useState('');
  const [promoCode, setPromoCode] = useState('NATUREFIRST');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const [themePaletteId, setThemePaletteId] = useState(() => {
    try {
      return localStorage.getItem('scribbiles_palette') || 'emerald';
    } catch {
      return 'emerald';
    }
  });
  const [fontPairingId, setFontPairingId] = useState(() => {
    try {
      return localStorage.getItem('scribbiles_font') || 'couture';
    } catch {
      return 'couture';
    }
  });

  useEffect(() => {
    const palette =
      THEME_PALETTES.find((t) => t.id === themePaletteId) || THEME_PALETTES[0];
    const fonts =
      FONT_PAIRINGS.find((f) => f.id === fontPairingId) || FONT_PAIRINGS[0];
    const root = document.documentElement;
    Object.entries(palette.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    Object.entries(fonts.vars).forEach(([k, v]) => root.style.setProperty(k, v));
    try {
      localStorage.setItem('scribbiles_palette', themePaletteId);
      localStorage.setItem('scribbiles_font', fontPairingId);
    } catch {}
  }, [themePaletteId, fontPairingId]);

  const currentRoute = history[history.length - 1];

  useEffect(() => {
    try {
      if (auth) localStorage.setItem('scribbiles_auth', JSON.stringify(auth));
      else localStorage.removeItem('scribbiles_auth');
    } catch {}
  }, [auth]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_products_v3', JSON.stringify(products));
    } catch {}
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_bag', JSON.stringify(bag));
    } catch {}
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_wishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_promos', JSON.stringify(promos));
    } catch {}
  }, [promos]);

  useEffect(() => {
    try {
      localStorage.setItem('scribbiles_bespoke', JSON.stringify(bespokeRequests));
    } catch {}
  }, [bespokeRequests]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setHistory((prev) => {
        const last = prev[prev.length - 1];
        if (last.screen === parsed.screen && last.param === parsed.param) return prev;
        return [...prev, parsed];
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (message) => {
    setToast({ visible: true, message });
    window.clearTimeout(window.__scribbilesToastTimer);
    window.__scribbilesToastTimer = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  };

  const navigate = (screen, param = null) => {
    setDrawerOpen(false);
    if (screen === 'admin' && auth?.role !== 'admin') {
      showToast('Admin email & password required');
      return;
    }
    const nextHash = param ? `#/${screen}/${param}` : `#/${screen}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setHistory((prev) => [...prev, { screen, param }]);
  };

  const loginCustomer = ({ name, email, password }) => {
    if (!email.trim() || !password.trim()) {
      return { ok: false, error: 'Please enter both email and password.' };
    }
    const displayName = name.trim() || email.split('@')[0];
    setAuth({ role: 'customer', name: displayName, email: email.trim() });
    window.location.hash = '#/home';
    setHistory([{ screen: 'home', param: null }]);
    showToast(`Welcome to SCRIBBILES, ${displayName}`);
    return { ok: true };
  };

  const loginAdmin = ({ email, password }) => {
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password.trim() === ADMIN_PASS
    ) {
      setAuth({
        role: 'admin',
        name: 'Ananya Sen (Admin)',
        email: ADMIN_EMAIL,
      });
      window.location.hash = '#/admin';
      setHistory([{ screen: 'admin', param: null }]);
      showToast('Admin Atelier unlocked');
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid admin email or password.',
    };
  };

  const logout = () => {
    setDrawerOpen(false);
    setAuth(null);
    window.location.hash = '';
    setHistory([{ screen: 'home', param: null }]);
  };

  const goBack = () => {
    setDrawerOpen(false);
    if (history.length > 1) {
      const nextHistory = history.slice(0, -1);
      const target = nextHistory[nextHistory.length - 1];
      setHistory(nextHistory);
      const targetHash = target.param ? `#/${target.screen}/${target.param}` : `#/${target.screen}`;
      window.location.hash = targetHash;
    } else {
      navigate('home');
    }
  };

  const addToBag = (productId, options = {}) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const finish = options.finish || product.finishes[0]?.fullLabel || '18K Gold Plated';
    const length =
      options.length || product.lengths[1]?.fullLabel || product.lengths[0]?.fullLabel || '18 inches';
    const designStyle = options.designStyle || product.designStyle || '';
    const customColour = options.customColour || '';
    const engravingFont = options.engravingFont || '';
    const monogram = options.monogram || '';
    const qty = options.qty || 1;
    const key = `${productId}__${finish}__${length}__${designStyle}__${customColour}__${engravingFont}__${monogram}`;

    setBag((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId,
          finish,
          length,
          designStyle,
          customColour,
          engravingFont,
          monogram,
          qty,
        },
      ];
    });

    if (!options.silent) {
      showToast(`${product.name} added to bag`);
    }
  };

  const updateBagQty = (key, delta) => {
    setBag((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeFromBag = (key) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
    showToast('Removed from shopping bag');
  };

  const toggleWishlist = (productId) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Atelier Wishlist');
        return prev.filter((id) => id !== productId);
      }
      showToast(product ? `Saved ${product.name} to Wishlist` : 'Saved to Atelier Wishlist');
      return [...prev, productId];
    });
  };

  const moveToWishlist = (bagItem) => {
    setWishlist((prev) =>
      prev.includes(bagItem.productId) ? prev : [...prev, bagItem.productId]
    );
    setBag((prev) => prev.filter((item) => item.key !== bagItem.key));
    showToast('Moved piece to your Atelier Wishlist');
  };

  const applyPromo = (code) => {
    const normalized = code.trim().toUpperCase();
    const match = promos.find((p) => p.code === normalized && p.active);
    if (match) {
      setPromoCode(normalized);
      showToast(`Privilege code ${normalized} applied`);
      return true;
    }
    showToast('Try code NATUREFIRST for ₹500 off');
    return false;
  };

  const removePromo = () => {
    setPromoCode('');
    showToast('Privilege code removed');
  };

  // Admin Operations
  const addProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Added "${newProduct.name}" to catalog`);
  };

  const updateProduct = (id, patch) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
    showToast('Catalog piece updated');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setBag((prev) => prev.filter((item) => item.productId !== id));
    setWishlist((prev) => prev.filter((w) => w !== id));
    showToast('Piece removed from catalog');
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    showToast(`Order ${orderId} updated to "${status}"`);
  };

  const addPromo = (promo) => {
    setPromos((prev) => [promo, ...prev.filter((p) => p.code !== promo.code)]);
    showToast(`Promo ${promo.code} created`);
  };

  const togglePromoActive = (code) => {
    setPromos((prev) =>
      prev.map((p) => (p.code === code ? { ...p, active: !p.active } : p))
    );
  };

  const submitBespokeRequest = (req) => {
    const created = {
      ...req,
      id: `BSP-2026-${Math.floor(200 + Math.random() * 799)}`,
      status: 'Consultation Scheduled',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setBespokeRequests((prev) => [created, ...prev]);
    showToast(`Commission ${created.id} submitted to Atelier`);
    return created;
  };

  const updateBespokeStatus = (id, status) => {
    setBespokeRequests((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    showToast(`Bespoke ${id} updated`);
  };

  const bagDetailed = useMemo(() => {
    return bag
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean);
  }, [bag, products]);

  const bagCount = useMemo(
    () => bagDetailed.reduce((acc, item) => acc + item.qty, 0),
    [bagDetailed]
  );

  const subtotal = useMemo(
    () => bagDetailed.reduce((acc, item) => acc + item.product.price * item.qty, 0),
    [bagDetailed]
  );

  const discount = useMemo(() => {
    if (!subtotal || !promoCode) return 0;
    const match = promos.find((p) => p.code === promoCode && p.active);
    if (!match) return 0;
    if (match.type === 'flat') return Math.min(match.value, subtotal);
    return Math.round((subtotal * match.value) / 100);
  }, [promoCode, promos, subtotal]);

  const shippingFee = subtotal === 0 || subtotal >= 1999 ? 0 : 149;
  const totalAmount = Math.max(0, subtotal - discount + shippingFee);

  const placeOrder = ({ address, paymentMethod }) => {
    const codFee = paymentMethod === 'Cash on Delivery' ? 49 : 0;
    const finalTotal = totalAmount + codFee;
    const newOrder = {
      id: `SCR-2026-${Math.floor(4200 + Math.random() * 5700)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Confirmed • Atelier Curing Check',
      customerName: address.fullName,
      total: finalTotal,
      paymentMethod,
      address: `${address.line1}, ${address.city}, ${address.state} ${address.pincode}`,
      giftNote: giftNoteEnabled && giftNoteText.trim() ? giftNoteText.trim() : null,
      items: bagDetailed.map((item) => ({
        name: item.product.name,
        variant: [
          item.finish,
          item.length,
          item.designStyle,
          item.customColour,
          item.monogram ? `"${item.monogram}" (${item.engravingFont || 'Script'})` : '',
        ]
          .filter(Boolean)
          .join(' • '),
        qty: item.qty,
        price: item.product.price,
        image: item.product.images[0],
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setBag([]);
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        auth,
        isAdmin: auth?.role === 'admin',
        loginCustomer,
        loginAdmin,
        logout,
        route: currentRoute,
        navigate,
        goBack,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        bag: bagDetailed,
        bagCount,
        subtotal,
        discount,
        shippingFee,
        totalAmount,
        addToBag,
        updateBagQty,
        removeFromBag,
        moveToWishlist,
        wishlist,
        toggleWishlist,
        orders,
        placeOrder,
        updateOrderStatus,
        promos,
        addPromo,
        togglePromoActive,
        bespokeRequests,
        submitBespokeRequest,
        updateBespokeStatus,
        giftNoteEnabled,
        setGiftNoteEnabled,
        giftNoteText,
        setGiftNoteText,
        promoCode,
        applyPromo,
        removePromo,
        drawerOpen,
        setDrawerOpen,
        toast,
        showToast,
        themePaletteId,
        setThemePaletteId,
        fontPairingId,
        setFontPairingId,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
