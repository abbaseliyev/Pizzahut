import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

function toNumberPrice(price) {
  if (typeof price === "number") return price;

  const n = Number.parseFloat(String(price).replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

const STORAGE_KEY = "pizzahut_cart_v1";

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const addToCart = (product) => {
    if (!product?.id) return;

    const normalized = {
      id: product.id,
      title: product.title ?? "Məhsul",
      price: toNumberPrice(product.price),
      img: product.img,
    };

    setCart((prev) => {
      const idx = prev.findIndex((x) => x.id === normalized.id);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: (copy[idx].quantity ?? 1) + 1 };
        return copy;
      }
      return [...prev, { ...normalized, quantity: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((x) =>
        x.id === id ? { ...x, quantity: (x.quantity ?? 1) + 1 } : x,
      ),
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((x) =>
          x.id === id ? { ...x, quantity: (x.quantity ?? 1) - 1 } : x,
        )
        .filter((x) => (x.quantity ?? 0) > 0),
    );
  };

  const totalCount = useMemo(
    () => cart.reduce((sum, x) => sum + (x.quantity ?? 0), 0),
    [cart],
  );

  const value = useMemo(
    () => ({ cart, addToCart, increaseQty, decreaseQty, totalCount }),
    [cart, totalCount],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx){ throw new Error("useCart must be used inside <CartProvider>");}
  return ctx;
}
