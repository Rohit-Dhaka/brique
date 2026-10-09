import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cocoa text-ivory">

      {/* ========================================
          MAIN FOOTER
      ======================================== */}
      <div className="container py-14 sm:py-16 lg:py-20">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">

          {/* ====================================
              BRAND
          ==================================== */}
          <div>

            <a
              href="#home"
              className="group inline-block"
            >
              <h2 className="font-heading text-5xl leading-none tracking-tight text-ivory transition-opacity group-hover:opacity-80 sm:text-6xl">
                BRIQUE
              </h2>

              <p className="mt-2 text-[9px] uppercase tracking-[0.32em] text-latte">
                Artisan Bakery
              </p>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-6 text-ivory/55">
              Crafted with care for your sweetest moments.
            </p>

            {/* Instagram */}
        

          </div>


          {/* ====================================
              NAVIGATION
          ==================================== */}
          <div>

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-latte">
              Explore
            </p>

            <nav className="flex flex-col items-start gap-3">

              {[
                ["Home", "#home"],
                ["Cakes", "#cakes"],
                ["Menu", "#menu"],
                ["Gallery", "#gallery"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-1.5 text-sm text-ivory/65 transition-colors duration-300 hover:text-ivory"
                >
                  {label}

                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}

            </nav>

          </div>


          {/* ====================================
              VISIT
          ==================================== */}
          <div>

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-latte">
              Visit Us
            </p>

            <div className="space-y-3 text-sm text-ivory/65">

              <p>
                Hisar, Haryana
                <br />
                India
              </p>

              <a
                href="#contact"
                className="group flex w-fit items-center gap-1.5 pt-2 transition-colors hover:text-ivory"
              >
                Get in touch

                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>

          </div>

        </div>

      </div>


      {/* ========================================
          BOTTOM BAR
      ======================================== */}
      <div className="border-t border-ivory/10">

        <div className="container">

          <div className="flex flex-col gap-2 py-5 text-[11px] text-ivory/35 sm:flex-row sm:items-center sm:justify-between">

            <p>
              © {new Date().getFullYear()} BRIQUE
            </p>

            <div className="flex gap-5">

              <a
                href="#privacy"
                className="transition-colors hover:text-ivory/70"
              >
                Privacy
              </a>

              <a
                href="#terms"
                className="transition-colors hover:text-ivory/70"
              >
                Terms
              </a>

            </div>

            <p className="hidden md:block">
              Made with love & butter.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;