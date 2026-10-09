import  { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  X,
} from "lucide-react";

/* =========================
   WHATSAPP NUMBER
========================= */

const WHATSAPP_NUMBER = "919999999999";

/* =========================
   PRODUCTS
========================= */

const menuItems = [
  {
    id: 1,
    category: "Cake",
    name: "Classic Chocolate",
    price: 699,
    description:
      "Rich chocolate layers with smooth cream, freshly baked for beautiful celebrations.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 2,
    category: "Special",
    name: "Hazelnut Delight",
    price: 799,
    description:
      "Soft sponge layered with roasted hazelnuts and delicate cream.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 3,
    category: "Dessert",
    name: "Berry Cream",
    price: 749,
    description:
      "Light vanilla sponge, silky cream and fresh seasonal berries.",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 4,
    category: "Cake",
    name: "Vanilla Caramel",
    price: 699,
    description:
      "Delicate vanilla layers finished with smooth caramel cream.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 5,
    category: "Special",
    name: "Strawberry Cloud",
    price: 849,
    description:
      "Soft sponge, fresh strawberries and a light whipped cream.",
    image:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=90",
  },
  {
    id: 6,
    category: "Signature",
    name: "Red Velvet",
    price: 899,
    description:
      "Velvety cocoa sponge paired with silky cream cheese frosting.",
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=1000&q=90",
  },
];

/* =========================
   COMPONENT
========================= */

const MenuHighlights = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  /* =========================
     SLIDER
  ========================= */

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % menuItems.length);
  };

  const prevSlide = () => {
    setStartIndex(
      (prev) => (prev - 1 + menuItems.length) % menuItems.length
    );
  };

  const visibleItems = [
    menuItems[startIndex % menuItems.length],
    menuItems[(startIndex + 1) % menuItems.length],
    menuItems[(startIndex + 2) % menuItems.length],
  ];

  /* =========================
     ADD TO CART
  ========================= */

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  };

  /* =========================
     INCREASE
  ========================= */

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  /* =========================
     DECREASE
  ========================= */

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  /* =========================
     REMOVE
  ========================= */

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  /* =========================
     CART TOTAL
  ========================= */

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  /* =========================
     WHATSAPP ORDER
  ========================= */

  const orderOnWhatsApp = () => {
    if (cart.length === 0) return;

    const productMessage = cart
      .map(
        (item) =>
          `• ${item.name} × ${item.quantity} — ₹${(
            item.price * item.quantity
          ).toLocaleString("en-IN")}`
      )
      .join("\n");

    const message = `Hello BRIQUE 👋

I would like to order:

${productMessage}

*Total: ₹${cartTotal.toLocaleString("en-IN")}*

Please confirm my order and let me know the available delivery/pickup time.

Thank you!`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      {/* =================================
          MENU SECTION
      ================================= */}

      <section
        id="menu"
        className="overflow-hidden bg-ivory py-16 sm:py-20 lg:py-24"
      >
        <div className="container">

          {/* =========================
              HEADER
          ========================= */}

          <div className="mx-auto max-w-2xl text-center">

            <p className="text-eyebrow uppercase text-muted">
              BRIQUE · Our Menu
            </p>

            <h2 className="mt-3 font-heading text-4xl leading-tight text-cocoa sm:text-5xl lg:text-6xl">
              A little something
              <br />
              <span className="text-caramel">
                for everyone.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-muted sm:text-sm">
              Beautifully baked favourites made with thoughtful
              ingredients and a touch of BRIQUE.
            </p>

          </div>

          {/* =========================
              PRODUCTS
          ========================= */}

          <div className="relative mt-10 sm:mt-12 lg:mt-14">

            {/* LEFT ARROW */}

            <button
              onClick={prevSlide}
              type="button"
              aria-label="Previous products"
              className="absolute -left-3 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-cocoa shadow-soft transition-all duration-300 hover:bg-cocoa hover:text-ivory lg:flex xl:-left-8"
            >
              <ArrowLeft
                size={20}
                strokeWidth={1.5}
              />
            </button>

            {/* PRODUCT GRID */}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {visibleItems.map((item) => (
                <article
                  key={`${item.id}-${startIndex}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-biscuit bg-cream transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
                >

                  {/* IMAGE */}

                  <div className="relative aspect-[1.15/1] overflow-hidden">

                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* IMAGE OVERLAY */}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />

                    {/* CATEGORY */}

                    <span className="absolute left-4 top-4 rounded-full bg-cocoa/90 px-3.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
                      {item.category}
                    </span>

                  </div>

                  {/* CONTENT */}

                  <div className="px-5 pb-5 pt-5 sm:px-6 sm:pb-6">

                    <div className="flex items-start justify-between gap-4">

                      <h3 className="font-heading text-2xl leading-tight text-cocoa sm:text-[27px]">
                        {item.name}
                      </h3>

                      <span className="shrink-0 pt-1 text-sm font-semibold text-cocoa">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>

                    </div>

                    <p className="mt-2 text-xs leading-6 text-muted sm:text-[13px]">
                      {item.description}
                    </p>

                    {/* BUY BUTTON */}

                    <button
                      onClick={() => addToCart(item)}
                      type="button"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-cocoa px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:bg-caramel"
                    >
                      <ShoppingBag
                        size={15}
                        strokeWidth={1.5}
                      />

                      Add to Cart
                    </button>

                  </div>

                </article>
              ))}

            </div>

            {/* RIGHT ARROW */}

            <button
              onClick={nextSlide}
              type="button"
              aria-label="Next products"
              className="absolute -right-3 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-cocoa shadow-soft transition-all duration-300 hover:bg-cocoa hover:text-ivory lg:flex xl:-right-8"
            >
              <ArrowRight
                size={20}
                strokeWidth={1.5}
              />
            </button>

          </div>

          {/* =========================
              MOBILE ARROWS
          ========================= */}

          <div className="mt-6 flex justify-center gap-3 lg:hidden">

            <button
              onClick={prevSlide}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-biscuit text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
            >
              <ArrowLeft size={17} />
            </button>

            <button
              onClick={nextSlide}
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-biscuit text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
            >
              <ArrowRight size={17} />
            </button>

          </div>

        </div>
      </section>

      {/* =================================
          FLOATING CART BUTTON
      ================================= */}

      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          type="button"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-cocoa px-5 py-3.5 text-ivory shadow-elevated transition-all duration-300 hover:-translate-y-1 hover:bg-caramel sm:bottom-7 sm:right-7"
        >
          <div className="relative">

            <ShoppingCart
              size={19}
              strokeWidth={1.5}
            />

            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[8px] font-bold text-white">
              {cartCount}
            </span>

          </div>

          <span className="text-[10px] font-semibold uppercase tracking-[0.15em]">
            View Cart
          </span>
        </button>
      )}

      {/* =================================
          CART OVERLAY
      ================================= */}

      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-espresso/30 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          {/* CART DRAWER */}

          <aside
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-elevated"
          >

            {/* =========================
                CART HEADER
            ========================= */}

            <div className="flex items-center justify-between border-b border-biscuit px-6 py-5 sm:px-7">

              <div>

                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
                  BRIQUE
                </p>

                <h3 className="mt-1 font-heading text-3xl text-cocoa">
                  Your Cart
                </h3>

              </div>

              <button
                onClick={() => setCartOpen(false)}
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-biscuit text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
              >
                <X size={18} />
              </button>

            </div>

            {/* =========================
                CART ITEMS
            ========================= */}

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">

              {cart.length === 0 ? (

                <div className="flex h-full flex-col items-center justify-center text-center">

                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-caramel">
                    <ShoppingBag
                      size={24}
                      strokeWidth={1.3}
                    />
                  </div>

                  <h4 className="mt-5 font-heading text-2xl text-cocoa">
                    Your cart is empty
                  </h4>

                  <p className="mt-2 max-w-xs text-xs leading-6 text-muted">
                    Add something delicious from our menu and
                    make your moment a little sweeter.
                  </p>

                  <button
                    onClick={() => setCartOpen(false)}
                    type="button"
                    className="mt-6 rounded-full bg-cocoa px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-caramel"
                  >
                    Explore Cakes
                  </button>

                </div>

              ) : (

                <div className="space-y-4">

                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-biscuit bg-cream p-3"
                    >

                      <div className="flex gap-4">

                        {/* IMAGE */}

                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />

                        {/* DETAILS */}

                        <div className="min-w-0 flex-1">

                          <div className="flex justify-between gap-3">

                            <div>
                              <h4 className="font-heading text-xl leading-none text-cocoa">
                                {item.name}
                              </h4>

                              <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted">
                                {item.category}
                              </p>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.id)}
                              type="button"
                              className="text-muted transition-colors hover:text-caramel"
                            >
                              <X size={15} />
                            </button>

                          </div>

                          <div className="mt-4 flex items-center justify-between">

                            {/* QUANTITY */}

                            <div className="flex items-center rounded-full border border-biscuit bg-ivory">

                              <button
                                onClick={() =>
                                  decreaseQuantity(item.id)
                                }
                                type="button"
                                className="flex h-8 w-8 items-center justify-center text-cocoa hover:text-caramel"
                              >
                                <Minus size={13} />
                              </button>

                              <span className="w-6 text-center text-xs font-semibold text-cocoa">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  increaseQuantity(item.id)
                                }
                                type="button"
                                className="flex h-8 w-8 items-center justify-center text-cocoa hover:text-caramel"
                              >
                                <Plus size={13} />
                              </button>

                            </div>

                            {/* PRICE */}

                            <p className="text-sm font-semibold text-cocoa">
                              ₹
                              {(
                                item.price * item.quantity
                              ).toLocaleString("en-IN")}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>
                  ))}

                </div>

              )}

            </div>

            {/* =========================
                CART FOOTER
            ========================= */}

            {cart.length > 0 && (
              <div className="border-t border-biscuit bg-cream px-6 py-6 sm:px-7">

                <div className="flex items-center justify-between">

                  <span className="text-xs uppercase tracking-[0.15em] text-muted">
                    Total
                  </span>

                  <span className="font-heading text-3xl text-cocoa">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>

                </div>

                {/* WHATSAPP */}

                <button
                  onClick={orderOnWhatsApp}
                  type="button"
                  className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-cocoa px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:bg-caramel hover:shadow-caramel"
                >
                  <Check
                    size={16}
                    strokeWidth={1.7}
                  />

                  Order on WhatsApp
                </button>

                <p className="mt-3 text-center text-[10px] leading-5 text-muted">
                  We'll confirm your order, pickup or delivery
                  details on WhatsApp.
                </p>

              </div>
            )}

          </aside>
        </div>
      )}
    </>
  );
};

export default MenuHighlights;