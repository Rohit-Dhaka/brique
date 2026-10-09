
import { ArrowRight } from "lucide-react";
import Navbar from "../layout/Navbar";

const Hero = () => {
  return (
    <section
      id="home"
      // className="relative overflow-hidden px-3 pt-3 sm:px-5 sm:pt-5"
      className="relative overflow-hidden "
    >

      {/* Main Rounded Hero */}
      <div className="relative min-h-[680px] overflow-hidden  bg-[#E7D4C9] sm:min-h-[720px] lg:min-h-[780px] ">

        {/* =====================================
            BACKGROUND
        ====================================== */}

        <div className="absolute inset-0">

          {/* Soft background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#E9D8CE] via-[#E4D0C5] to-[#D4B8A5]" />

          {/* Large soft circle */}
          <div className="absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-[#F2E7D5]/40 blur-3xl sm:h-[550px] sm:w-[550px]" />

          {/* Decorative circle */}
          <div className="absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-[#D1B89A]/30 blur-2xl" />

        </div>

        {/* =====================================
            DECORATIVE BAKERY ELEMENT
        ====================================== */}

        <div className="pointer-events-none absolute bottom-0 right-[-30px] hidden h-[520px] w-[520px] lg:block">

          {/* Plate */}
          <div className="absolute bottom-16 left-1/2 h-20 w-[430px] -translate-x-1/2 rounded-[50%] bg-[#F8F3EA] shadow-[0_25px_45px_rgba(36,23,20,0.18)]" />

          <div className="absolute bottom-[82px] left-1/2 h-12 w-[350px] -translate-x-1/2 rounded-[50%] border border-cocoa/10 bg-[#EEE5D8]" />

          {/* Cake / Cup */}
          <div className="absolute bottom-24 left-1/2 h-[290px] w-[220px] -translate-x-1/2 rounded-b-[35px] rounded-t-[45%] bg-gradient-to-r from-[#B97845] via-[#E1A66D] to-[#C9854D] shadow-[0_30px_45px_rgba(36,23,20,0.2)]">

            {/* Cake cream */}
            <div className="absolute -top-7 left-1/2 h-20 w-[190px] -translate-x-1/2 rounded-[50%] bg-[#FFF9EF] shadow-md" />

            <div className="absolute -top-14 left-[20%] h-16 w-[145px] rounded-[50%] bg-[#FFFDF8]" />

            <div className="absolute -top-20 left-[35%] h-14 w-[100px] rounded-[50%] bg-[#FFFDF8]" />

            {/* Chocolate pieces */}
            <span className="absolute left-[28%] top-[-20px] h-3 w-3 rounded-full bg-cocoa" />
            <span className="absolute left-[55%] top-[-30px] h-3 w-3 rounded-full bg-cocoa" />
            <span className="absolute left-[70%] top-[-10px] h-2.5 w-2.5 rounded-full bg-cocoa" />

          </div>

        </div>

        {/* =====================================
            NAVBAR
        ====================================== */}

        {/* <Navbar/> */}

        {/* =====================================
            HERO CONTENT
        ====================================== */}

        <div className="relative z-10 flex min-h-[680px] items-center sm:min-h-[720px] lg:min-h-[780px]">

          <div className="container">

            <div className="max-w-xl pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-20 lg:pt-28">

              {/* Eyebrow */}
              <p
                className="mb-6 text-eyebrow uppercase text-cocoa/70"
              >
                Artisan Bakery · Hisar
              </p>

              {/* Heading */}
              <h1 className="font-heading text-[clamp(3.7rem,9vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.045em] text-espresso">

                Sweet
                <br />

                <span className="italic">
                  moments
                </span>

                <br />

                <span>
                  start here.
                </span>

              </h1>

              {/* Description */}
              <p className="mt-7 max-w-md text-sm leading-7 text-espresso/65 sm:text-base">
                Handcrafted cakes, pastries and desserts
                made fresh for your sweetest celebrations.
              </p>

              {/* CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">

                <a
                  href="#cakes"
                  className="group flex items-center gap-3 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-ivory transition-all duration-300 hover:bg-espresso"
                >
                  Explore Cakes

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#about"
                  className="text-sm font-medium text-cocoa underline decoration-cocoa/30 underline-offset-4 transition-all hover:decoration-cocoa"
                >
                  Our Story
                </a>

              </div>

            </div>

          </div>

        </div>

 

      </div>

    </section>
  );
};

export default Hero;