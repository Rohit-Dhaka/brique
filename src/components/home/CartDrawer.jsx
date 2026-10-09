
import {
  Check,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";

// import { useCart } from "../context/CartContext";
import { useCart } from "../../context/CartContext";

const WHATSAPP_NUMBER = "919999999999";

const CartDrawer = ({ isOpen, onClose }) => {
  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  /* =========================
     WHATSAPP ORDER
  ========================= */

  const orderOnWhatsApp = () => {
    if (cart.length === 0) return;

    const products = cart
      .map(
        (item) =>
          `• ${item.name} × ${item.quantity} — ₹${(
            item.price * item.quantity
          ).toLocaleString("en-IN")}`
      )
      .join("\n");

    const message = `Hello BRIQUE 👋

I would like to order:

${products}

Total: ₹${cartTotal.toLocaleString("en-IN")}

Please confirm my order and let me know the available pickup/delivery time.

Thank you!`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-espresso/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        onClick={(event) => event.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-elevated"
      >

        {/* =========================
            HEADER
        ========================= */}

        <div className="flex items-center justify-between border-b border-biscuit px-6 py-5">

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
              BRIQUE
            </p>

            <h2 className="mt-1 font-heading text-3xl text-cocoa">
              Your Cart
            </h2>
          </div>

          <button
            onClick={onClose}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-biscuit text-cocoa transition-colors hover:bg-cocoa hover:text-ivory"
          >
            <X size={18} />
          </button>

        </div>

        {/* =========================
            CART CONTENT
        ========================= */}

        <div className="flex-1 overflow-y-auto px-6 py-6">

          {cart.length === 0 ? (

            <div className="flex h-full flex-col items-center justify-center text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-caramel">
                <ShoppingBag
                  size={24}
                  strokeWidth={1.3}
                />
              </div>

              <h3 className="mt-5 font-heading text-2xl text-cocoa">
                Your cart is empty
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-6 text-muted">
                Add something delicious from our menu.
              </p>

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
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />

                    {/* DETAILS */}

                    <div className="min-w-0 flex-1">

                      <div className="flex justify-between gap-3">

                        <div>
                          <h3 className="font-heading text-xl leading-none text-cocoa">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-muted">
                            {item.category}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(item.id)
                          }
                          type="button"
                          className="text-muted hover:text-caramel"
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
            FOOTER
        ========================= */}

        {cart.length > 0 && (

          <div className="border-t border-biscuit bg-cream px-6 py-6">

            <div className="flex items-center justify-between">

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                Total
              </span>

              <span className="font-heading text-3xl text-cocoa">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>

            </div>

            <button
              onClick={orderOnWhatsApp}
              type="button"
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-cocoa px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:bg-caramel hover:shadow-caramel"
            >
              <Check size={16} />

              Order on WhatsApp
            </button>

            <p className="mt-3 text-center text-[10px] leading-5 text-muted">
              We'll confirm your order and delivery details
              on WhatsApp.
            </p>

          </div>

        )}

      </aside>
    </div>
  );
};

export default CartDrawer;