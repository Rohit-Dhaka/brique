
import {
  Heart,
  Leaf,
  ShieldCheck,
  Truck,
} from "lucide-react";

const trustItems = [
  {
    icon: Heart,
    title: "Made With Care",
    description: "Every cake is handcrafted with attention to every detail.",
  },
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We use carefully selected ingredients for every bake.",
  },
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description: "Consistent quality, beautiful presentation, every time.",
  },
  {
    icon: Truck,
    title: "Freshly Delivered",
    description: "Your order reaches you fresh and ready to celebrate.",
  },
];

const TrustSection = () => {
  return (
    <section className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="container">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-eyebrow uppercase text-muted">
            Why BRIQUE
          </p>

          <h2 className="mt-3 font-heading text-section-title text-cocoa">
            Made for moments
            <br />
            worth remembering.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            From the first whisk to the final detail, every BRIQUE creation
            is made with care, quality and a little extra love.
          </p>
        </div>

        {/* Trust Items */}
        <div className="mt-12 grid border-y border-biscuit sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">

          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`
                  group px-6 py-8 text-center
                  transition-all duration-300
                  hover:bg-ivory
                  sm:px-8 sm:py-10
                  lg:py-12
                  ${
                    index !== trustItems.length - 1
                      ? "border-b border-biscuit sm:border-r lg:border-b-0"
                      : ""
                  }
                  ${
                    index === 1
                      ? "sm:border-r-0 lg:border-r"
                      : ""
                  }
                `}
              >
                {/* Icon */}
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-biscuit bg-ivory text-caramel transition-all duration-300 group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-ivory">
                  <Icon size={19} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="mt-5 font-heading text-xl text-cocoa sm:text-2xl">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mx-auto mt-3 max-w-[220px] text-xs leading-6 text-muted sm:text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default TrustSection;