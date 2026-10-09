import  { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";


import { useCart } from "../../context/CartContext";

const Navbar = ({ onCartClick }) => {
  const [open, setOpen] = useState(false);

  const { cartCount } = useCart();

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav className="absolute left-0 right-0 top-0 z-50">
      <div className="container">
        <div className="flex h-20 items-center justify-between border-b border-cocoa/10">

          {/* =================================
              LOGO
          ================================= */}

          <a
            href="#home"
            onClick={closeMenu}
            className="relative z-[110] flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cocoa text-ivory">
              <span className="font-heading text-xl">
                B
              </span>
            </div>

            <div>
              <h1 className="font-heading text-2xl font-semibold leading-none text-cocoa">
                Brique
              </h1>

              <p className="mt-1 text-[8px] uppercase tracking-[0.25em] text-muted">
                Artisan Bakery
              </p>
            </div>
          </a>

          {/* =================================
              DESKTOP MENU
          ================================= */}

          <div className="hidden items-center gap-8 md:flex">

            <a
              href="#home"
              className="text-sm text-espresso transition-colors hover:text-caramel"
            >
              Home
            </a>

            <a
              href="#cakes"
              className="text-sm text-espresso transition-colors hover:text-caramel"
            >
              Cakes
            </a>

            <a
              href="#menu"
              className="text-sm text-espresso transition-colors hover:text-caramel"
            >
              Menu
            </a>

            <a
              href="#gallery"
              className="text-sm text-espresso transition-colors hover:text-caramel"
            >
              Gallery
            </a>

            <button
              type="button"
              className="flex items-center gap-1 text-sm text-espresso transition-colors hover:text-caramel"
            >
              About
              <ChevronDown size={14} />
            </button>

          </div>

          {/* =================================
              DESKTOP RIGHT
          ================================= */}

          <div className="hidden items-center gap-3 md:flex">

            {/* CART */}

            <button
              onClick={onCartClick}
              type="button"
              aria-label="Open cart"
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/15 bg-ivory/60 text-cocoa backdrop-blur-sm transition-all duration-300 hover:bg-cocoa hover:text-ivory"
            >
              <ShoppingCart
                size={18}
                strokeWidth={1.5}
              />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[8px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* ORDER */}

            <a
              href="#order"
              className="group flex items-center gap-2 rounded-full border border-cocoa/20 bg-ivory/70 px-6 py-2.5 text-sm font-medium text-cocoa backdrop-blur-sm transition-all duration-300 hover:bg-cocoa hover:text-ivory"
            >
              Order Now

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

          </div>

          {/* =================================
              MOBILE RIGHT
          ================================= */}

          <div className="flex items-center gap-2 md:hidden">

            {/* MOBILE CART */}

            <button
              onClick={onCartClick}
              type="button"
              aria-label="Open cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/20 bg-ivory/70 text-cocoa backdrop-blur-sm"
            >
              <ShoppingCart
                size={18}
                strokeWidth={1.5}
              />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[8px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* HAMBURGER */}

            <button
              onClick={() => setOpen(true)}
              type="button"
              aria-label="Open navigation"
              className="relative z-[110] flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/20 bg-ivory/70 text-cocoa backdrop-blur-sm"
            >
              <Menu
                size={20}
                strokeWidth={1.5}
              />
            </button>

          </div>

        </div>
      </div>

      {/* =================================
          MOBILE MENU OVERLAY
      ================================= */}

      <div
        className={`fixed inset-0 z-[100] bg-espresso/25 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
      />

      {/* =================================
          MOBILE FULL SCREEN MENU
      ================================= */}

      <div
        className={`fixed inset-y-0 left-0 z-[105] flex h-screen w-full flex-col bg-ivory transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* =========================
            MOBILE HEADER
        ========================= */}

        <div className="flex h-20 shrink-0 items-center justify-between border-b border-cocoa/10 px-5 sm:px-8">

          {/* Logo */}

          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cocoa text-ivory">
              <span className="font-heading text-xl">
                B
              </span>
            </div>

            <div>
              <h2 className="font-heading text-2xl font-semibold leading-none text-cocoa">
                Brique
              </h2>

              <p className="mt-1 text-[8px] uppercase tracking-[0.25em] text-muted">
                Artisan Bakery
              </p>
            </div>
          </a>

          {/* Close */}

          <button
            onClick={closeMenu}
            type="button"
            aria-label="Close navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/15 text-cocoa transition-all duration-300 hover:bg-cocoa hover:text-ivory"
          >
            <X
              size={20}
              strokeWidth={1.5}
            />
          </button>

        </div>

        {/* =========================
            MENU LINKS
        ========================= */}

        <div className="flex flex-1 flex-col overflow-y-auto px-5 py-8 sm:px-8">

          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
            Explore BRIQUE
          </p>

          <nav className="mt-5">

            {[
              ["01", "Home", "#home"],
              ["02", "Cakes", "#cakes"],
              ["03", "Menu", "#menu"],
              ["04", "Gallery", "#gallery"],
              ["05", "About", "#about"],
              ["06", "Contact", "#contact"],
            ].map(([number, name, href]) => (
              <a
                key={name}
                href={href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-cocoa/10 py-5"
              >

                <div className="flex items-center gap-5">

                  <span className="text-[9px] tracking-[0.12em] text-muted">
                    {number}
                  </span>

                  <span className="font-heading text-3xl text-cocoa transition-colors duration-300 group-hover:text-caramel sm:text-4xl">
                    {name}
                  </span>

                </div>

                <ArrowRight
                  size={18}
                  strokeWidth={1.4}
                  className="text-cocoa opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-caramel group-hover:opacity-100"
                />

              </a>
            ))}

          </nav>

          {/* =========================
              BOTTOM AREA
          ========================= */}

          <div className="mt-auto pt-8">

            {/* Cart */}

            <button
              onClick={() => {
                closeMenu();
                onCartClick?.();
              }}
              type="button"
              className="flex w-full items-center justify-between rounded-2xl border border-biscuit bg-cream px-5 py-4 text-left"
            >

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cocoa text-ivory">
                  <ShoppingCart
                    size={17}
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <p className="font-heading text-xl leading-none text-cocoa">
                    Your Cart
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-muted">
                    {cartCount}{" "}
                    {cartCount === 1
                      ? "Item"
                      : "Items"}
                  </p>
                </div>

              </div>

              <ArrowRight
                size={18}
                className="text-cocoa"
              />

            </button>

            {/* Order */}

            <a
              href="#order"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-cocoa px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-caramel"
            >
              Order Now

              <ArrowRight
                size={15}
              />
            </a>

            {/* Small text */}

            <p className="mt-5 text-center text-[9px] uppercase tracking-[0.16em] text-muted">
              Freshly baked · Made with care
            </p>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;