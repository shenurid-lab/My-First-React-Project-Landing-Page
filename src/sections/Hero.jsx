// src/components/Hero.jsx
import heroImg from "../assets/hero-figure.png";     // person sitting image
import decoLeft from "../assets/frame2.png";         // left blue shape
import decoRight from "../assets/frame.png";
import "../index.css";                               // custom animations

export default function Hero() {
  return (
    <section className="relative bg-[#EAF6FB] pt-8 -top-4 lg-top-2 min-h-[90vh] flex items-center">
      {/* Left Decorative Shape */}
      <img
        src={decoLeft}
        alt="Decorative Shape Left"
        className="
          hidden md:block absolute left-0
          top-[150px]       /* base */
          md:top-[330px]    /* tablet */
          lg:top-[200px]    /* desktop */
          xl:top-[200px]    /* large desktop */
          2xl:top-[280px]   /* very large */
          w-20 lg:w-18 md:w-14 z-10
        "
      />

      {/* Right Decorative Shape */}
      <img
        src={decoRight}
        alt="Decorative Shape Right"
        className="
          hidden md:block absolute right-0
          top-[200px]       /* base */
          md:top-[160px]    /* tablet */
          lg:top-[180px]    /* desktop */
          xl:top-[240px]    /* large desktop */
          2xl:top-[190px]   /* very large */
          w-16 lg:w-14 md:w-14 z-0
        "
      />

      {/* Content Grid */}
      <div className="relative max-w-[1536px] mx-auto px-6 md:px-12 lg:px-28 grid grid-cols-1 md:grid-cols-2 gap-12 mb-10 items-center z-10 w-full">
        
        {/* Right Hero Image (mobile first) */}
        <div className="flex justify-center md:justify-end relative order-1 md:order-2">
          <img
            src={heroImg}
            alt="Hero Person"
            className="max-w-lg w-full animate-float"
          />
        </div>

        {/* Left Text Section */}
        <div className="relative order-2 md:order-1">
          {/* Purple Glow */}
          <div
            className="absolute -top-10 left-1/2 md:left-1/3 lg:left-[100px] -translate-x-1/2
                       w-40 sm:w-56 md:w-72 h-40 sm:h-56 md:h-72
                       rounded-full bg-radial from-purple-300/30 to-transparent blur-2xl"
          ></div>

          <h1 className="relative text-center md:text-left text-[25px] md:text-[32px] lg:text-[38px] font-semibold text-gray-900 mb-6 leading-snug">
            Experienced <span className="text-[#1090CB]">mobile and web</span>{" "}
            applications and website <br className="hidden sm:block" /> builders measuring.
          </h1>

          <p className="text-center md:text-left text-gray-600 text-[15px] lg:mr-20 mb-10 lg:mb-[65px] leading-6">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
            applications and website builders measuring dozens of completed
            projects. We build and develop mobile applications for several top
            platforms, including Android & iOS.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-6 lg:px-10 py-3 rounded-lg text-white cursor-pointer bg-[#1090CB] transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500">
              Contact us
            </button>
            <button className="border border-[#1090CB] px-6 lg:px-10 py-3 rounded-lg text-[#1090CB] cursor-pointer bg-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-[#1090CB] hover:text-white">
              View more
            </button>
          </div>
        </div>
      </div>

      {/* Yellow Gradient Glow */}
      <div
        className="absolute right-[20px] md:right-[60px] lg:right-[280px] bottom-180 lg:bottom-90
                   w-60 md:w-72 h-40 md:h-56 lg:h-72
                   rounded-full bg-radial from-yellow-300/50 to-transparent blur-2xl z-0"
      ></div>
    </section>
  );
}
