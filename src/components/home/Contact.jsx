
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  // BRIQUE exact destination
  const destination =
    "196, Old Courts Commercial Complex, Lajpat Nagar, Hisar, Haryana 125001";

  // Google Maps Directions
  // User's current location will be used as origin
  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1` +
    `&destination=${encodeURIComponent(destination)}` +
    `&travelmode=driving` +
    `&dir_action=navigate`;

  return (
    <main className="bg-ivory text-espresso">

      {/* ========================================
          HERO
      ======================================== */}
      <section className="px-4 pb-14 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="container">

          <div className="max-w-4xl">

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-caramel" />

              <span className="text-eyebrow uppercase text-muted">
                Get in touch
              </span>
            </div>

            <h1 className="mt-6 font-heading text-[clamp(3.5rem,8vw,7rem)] leading-[0.9] tracking-[-0.04em] text-espresso">
              Let's make
              <br />
              something
              <br />
              <span className="italic text-cocoa">
                sweet.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-muted sm:text-base">
              Visit us for freshly baked cakes, pastries and
              desserts made for your sweetest moments.
            </p>

          </div>

        </div>
      </section>


      {/* ========================================
          CONTACT + MAP
      ======================================== */}
      <section className="pb-20 sm:pb-24 lg:pb-32">
        <div className="container">

          <div className="grid overflow-hidden rounded-[2rem] border border-border bg-cream lg:grid-cols-[0.75fr_1.25fr] lg:rounded-[2.5rem]">

            {/* ====================================
                CONTACT INFORMATION
            ==================================== */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">

              <div>

                <p className="text-eyebrow uppercase text-muted">
                  Visit BRIQUE
                </p>

                <h2 className="mt-4 font-heading text-4xl leading-tight text-cocoa sm:text-5xl">
                  Come say
                  <br />
                  <span className="italic">
                    hello.
                  </span>
                </h2>


                {/* ================================
                    DETAILS
                ================================= */}

                <div className="mt-10 space-y-7">

                  {/* Address */}
                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-cocoa">
                      <MapPin
                        size={17}
                        strokeWidth={1.6}
                      />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                        Address
                      </p>

                      <p className="mt-1 text-sm leading-6 text-espresso">
                        196, Old Courts Commercial Complex,
                        <br />
                        Lajpat Nagar, Hisar,
                        <br />
                        Haryana 125001
                      </p>
                    </div>

                  </div>


                  {/* Phone */}
                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-cocoa">
                      <Phone
                        size={17}
                        strokeWidth={1.6}
                      />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                        Phone
                      </p>

                      <a
                        href="tel:+919999999999"
                        className="mt-1 block text-sm transition-colors hover:text-caramel"
                      >
                        +91 99999 99999
                      </a>
                    </div>

                  </div>


                  {/* Email */}
                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-cocoa">
                      <Mail
                        size={17}
                        strokeWidth={1.6}
                      />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                        Email
                      </p>

                      <a
                        href="mailto:hello@brique.com"
                        className="mt-1 block text-sm transition-colors hover:text-caramel"
                      >
                        hello@brique.com
                      </a>
                    </div>

                  </div>


                  {/* Opening Hours */}
                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-cocoa">
                      <Clock
                        size={17}
                        strokeWidth={1.6}
                      />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                        Opening Hours
                      </p>

                      <p className="mt-1 text-sm leading-6">
                        Monday – Sunday
                        <br />
                        10:00 AM – 8:00 PM
                      </p>
                    </div>

                  </div>

                </div>

              </div>


              {/* ====================================
                  GET DIRECTIONS
              ================================= */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-10 flex w-fit items-center gap-3 rounded-full bg-cocoa px-6 py-3.5 text-sm font-medium text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-espresso"
              >
                Get Directions

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>


            {/* ====================================
                GOOGLE MAP
            ==================================== */}
         <div className="group relative min-h-[420px] overflow-hidden rounded-[2rem] border border-biscuit bg-cream shadow-card lg:min-h-[650px]">

  {/* Google Map */}
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3189.6995681063463!2d75.71933007502729!3d29.146337660563994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3912332e30ab7af7%3A0x18dbcbdc3c998aa4!2s196%2C%20Old%20Courts%20Commercial%20Complex%2C%20Lajpat%20Nagar%2C%20Hisar%2C%20Haryana%20125001!5e1!3m2!1sen!2sin!4v1788287827377!5m2!1sen!2sin"
    width="600"
    height="450"
    className="absolute inset-0 h-full w-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="BRIQUE Bakery Location"
  />

  {/* Soft BRIQUE Color Treatment */}
  <div className="pointer-events-none absolute inset-0 bg-ivory/10 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />

  {/* Top Gradient */}
  <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-espresso/15 to-transparent" />

  {/* Location Card */}
  <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
    <div className="rounded-[1.25rem] border border-white/40 bg-ivory/90 px-5 py-4 shadow-soft backdrop-blur-xl sm:px-6 sm:py-5">

      <div className="flex items-center gap-3">

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cocoa text-ivory">
          <span className="text-sm">B</span>
        </div>

        <div>
          <p className="font-heading text-2xl leading-none text-cocoa">
            BRIQUE
          </p>

          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">
            Artisan Bakery
          </p>
        </div>

      </div>

      <div className="mt-4 border-t border-biscuit pt-3">
        <p className="text-xs leading-5 text-muted">
          196, Old Courts Commercial Complex
          <br />
          Lajpat Nagar, Hisar
        </p>
      </div>

    </div>
  </div>

</div>

          </div>

        </div>
      </section>


      {/* ========================================
          BOTTOM CTA
      ======================================== */}
      <section className="border-t border-border bg-cream">
        <div className="container py-16 text-center sm:py-20 lg:py-24">

          <p className="text-eyebrow uppercase text-muted">
            Custom orders
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl font-heading text-4xl leading-tight text-cocoa sm:text-5xl lg:text-6xl">
            Have a cake idea?
            <br />

            <span className="italic">
              Let's create it.
            </span>
          </h2>

          <a
            href="mailto:hello@brique.com"
            className="group mx-auto mt-7 flex w-fit items-center gap-2 text-sm font-medium text-cocoa"
          >
            Start a conversation

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

        </div>
      </section>

    </main>
  );
};

export default Contact;