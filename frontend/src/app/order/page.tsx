"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COFFEE_PRODUCTS, CoffeeProduct } from "@/data/coffeeData";
import { ShoppingBag, Check, Plus, Minus, ArrowRight, Trash2 } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

interface CartItem {
  product: CoffeeProduct;
  size: "Regular" | "Large" | "Triple Shot";
  milk: "Whole Milk" | "Oat Milk" | "Almond Milk" | "None";
  temp: "Hot" | "Iced";
  quantity: number;
}

function OrderContent() {
  const searchParams = useSearchParams();
  const itemIdParam = searchParams?.get("item");

  const [selectedProduct, setSelectedProduct] = useState<CoffeeProduct>(
    COFFEE_PRODUCTS.find((p) => p.id === itemIdParam) || COFFEE_PRODUCTS[0]
  );
  const [size, setSize] = useState<"Regular" | "Large" | "Triple Shot">("Regular");
  const [milk, setMilk] = useState<"Whole Milk" | "Oat Milk" | "Almond Milk" | "None">("Whole Milk");
  const [temp, setTemp] = useState<"Hot" | "Iced">("Hot");
  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleAddToCart = () => {
    const newItem: CartItem = {
      product: selectedProduct,
      size,
      milk,
      temp,
      quantity,
    };
    setCart((prev) => [...prev, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const base = parseInt(item.product.price.replace("₹", "")) || 200;
      const sizeAdd = item.size === "Large" ? 40 : item.size === "Triple Shot" ? 70 : 0;
      const milkAdd = item.milk === "Oat Milk" ? 30 : item.milk === "Almond Milk" ? 30 : 0;
      return total + (base + sizeAdd + milkAdd) * item.quantity;
    }, 0);
  };

  const handleCheckout = () => {
    setOrderConfirmed(true);
    setTimeout(() => {
      setCart([]);
      setOrderConfirmed(false);
    }, 4500);
  };

  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Left Column: Drink Customizer */}
      <div className="lg:col-span-7 flex flex-col gap-8">
        {/* Select Product */}
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-caramel-light block mb-4">
            1. Select Brew Base
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {COFFEE_PRODUCTS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  selectedProduct.id === p.id
                    ? "bg-caramel/30 border-caramel-light shadow-md"
                    : "bg-coffee-medium/20 border-caramel/20 hover:bg-coffee-medium/40"
                }`}
              >
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <Image src={p.image} alt={p.name} fill className="object-contain" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-cream truncate">{p.name}</h4>
                  <span className="text-xs font-mono text-gradient-gold font-bold">{p.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Customization Options */}
        <div className="glass-panel p-6 rounded-3xl border-caramel/20 space-y-6">
          {/* Size */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-3">
              2. Cup Size
            </span>
            <div className="grid grid-cols-3 gap-3">
              {(["Regular", "Large", "Triple Shot"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`py-3 rounded-xl text-xs font-mono transition-all border ${
                    size === s
                      ? "bg-caramel-light text-espresso font-bold border-caramel-light"
                      : "bg-coffee-medium/40 text-beigeSoft border-caramel/20 hover:border-caramel/40"
                  }`}
                >
                  {s} {s === "Large" ? "(+₹40)" : s === "Triple Shot" ? "(+₹70)" : ""}
                </button>
              ))}
            </div>
          </div>

          {/* Milk */}
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-3">
              3. Milk Choice
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(["Whole Milk", "Oat Milk", "Almond Milk", "None"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMilk(m)}
                  className={`py-3 rounded-xl text-xs font-mono transition-all border ${
                    milk === m
                      ? "bg-caramel-light text-espresso font-bold border-caramel-light"
                      : "bg-coffee-medium/40 text-beigeSoft border-caramel/20 hover:border-caramel/40"
                  }`}
                >
                  {m} {m === "Oat Milk" || m === "Almond Milk" ? "(+₹30)" : ""}
                </button>
              ))}
            </div>
          </div>

          {/* Temp & Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-3">
                4. Temperature
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(["Hot", "Iced"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTemp(t)}
                    className={`py-3 rounded-xl text-xs font-mono transition-all border ${
                      temp === t
                        ? "bg-caramel-light text-espresso font-bold border-caramel-light"
                        : "bg-coffee-medium/40 text-beigeSoft border-caramel/20 hover:border-caramel/40"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-3">
                5. Quantity
              </span>
              <div className="flex items-center gap-4 bg-coffee-medium/40 p-1.5 rounded-xl border border-caramel/20 justify-between">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 rounded-lg bg-coffee-medium/80 hover:bg-caramel text-cream"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-mono text-base font-bold text-cream">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 rounded-lg bg-coffee-medium/80 hover:bg-caramel text-cream"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-bold text-xs tracking-widest uppercase shadow-lg flex items-center justify-center gap-2"
          >
            <Plus className="h-4 w-4" />
            <span>ADD CUSTOM BREW TO ORDER</span>
          </button>
        </div>
      </div>

      {/* Right Column: Order Summary & Cart */}
      <div className="lg:col-span-5">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border-caramel/30 sticky top-28">
          <h3 className="font-serif text-2xl font-bold text-cream mb-6 flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-caramel-light" />
            <span>YOUR ORDER BAG ({cart.length})</span>
          </h3>

          {orderConfirmed ? (
            <div className="py-12 text-center text-caramel-light flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-caramel/30 border border-caramel-light flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-caramel-light" />
              </div>
              <h4 className="font-serif text-xl font-bold text-cream mb-2">Order Transmitted to Barista!</h4>
              <p className="text-xs font-mono text-beigeSoft/70">Pickup at 12 Anand Nagar Counter in 10 mins.</p>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-12 text-center text-beigeSoft/60 font-mono text-xs">
              Your order bag is currently empty. Customizing a brew on the left to start.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="max-h-72 overflow-y-auto space-y-3 pr-2">
                {cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-espresso-dark/80 border border-caramel/20 flex justify-between items-center"
                  >
                    <div>
                      <h5 className="font-serif font-bold text-sm text-cream">{item.product.name}</h5>
                      <p className="text-[10px] font-mono text-beigeSoft/70">
                        {item.size} • {item.milk} • {item.temp} (x{item.quantity})
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(idx)}
                      className="text-beigeSoft/40 hover:text-caramel-light p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-caramel/20 flex justify-between items-center text-sm font-mono font-bold">
                <span>TOTAL ESTIMATE</span>
                <span className="text-xl text-gradient-gold">₹{calculateTotal()}</span>
              </div>

              <MagneticButton cursorType="order" className="w-full">
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-bold text-xs tracking-widest uppercase shadow-lg flex items-center justify-center gap-2"
                >
                  <span>TRANSMIT ORDER TO BARISTA</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </MagneticButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function OrderPage() {
  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      <section className="pt-36 pb-16 px-6 md:px-12 bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark border-b border-caramel/20">
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Custom Coffee Builder
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            ORDER ONLINE
          </h1>
          <p className="text-base text-beigeSoft/80 max-w-xl font-light leading-relaxed">
            Customize your coffee size, milk ratio, and temperature for express counter pickup at Coffee Café.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 text-center font-mono text-xs text-caramel-light">Loading Coffee Builder...</div>}>
        <OrderContent />
      </Suspense>

      <Footer />
    </main>
  );
}
