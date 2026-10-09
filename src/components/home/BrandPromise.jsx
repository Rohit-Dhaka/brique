
import { ArrowUpRight } from "lucide-react";

const BrandPromise = () => {
  return (
    <section className="bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">

          {/* Left */}
          <div>
            <p className="text-eyebrow uppercase text-muted">
              The BRIQUE Promise
            </p>

            <h2 className="mt-4 max-w-lg font-heading text-section-title text-cocoa">
              Simple ingredients.
              <br />
              <span className="text-caramel">Beautiful moments.</span>
            </h2>
          </div>

          {/* Right */}
          <div className="max-w-xl lg:ml-auto">
            <p className="text-lg leading-8 text-cocoa sm:text-xl sm:leading-9">
              We believe the best celebrations are made from the simplest
              things — honest ingredients, thoughtful details and something
              freshly baked with love.
            </p>

            <p className="mt-6 text-sm leading-7 text-muted">
              At BRIQUE, every creation is made to feel personal. From
              everyday treats to unforgettable celebrations, we bring
              craftsmanship and warmth to every bite.
            </p>

            {/* CTA */}
            <a
              href="#about"
              className="group mt-8 inline-flex items-center gap-3 border-b border-cocoa pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-cocoa transition-colors duration-300 hover:border-caramel hover:text-caramel"
            >
              Discover our story

              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-20 border-t border-biscuit pt-8 sm:mt-24 lg:mt-32">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="font-heading text-3xl text-cocoa sm:text-4xl lg:text-5xl">
              Baked with intention.
            </p>

            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              Since day one · BRIQUE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandPromise;