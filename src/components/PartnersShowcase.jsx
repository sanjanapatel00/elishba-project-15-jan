import React, { useState, useEffect, useRef } from 'react';

const PartnersShowcase = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef(null);

  const partners = [
    { name: "COURTYARD MARRIOTT, BHOPAL", logo: "/png-clipart-marriott-courtyard-courtyard-by-marriott-bhopal-marriott-international-hotel-hotel-text-logo-removebg-preview.png" },
    { name: "HOTEL MARRIOTT INDORE", logo: "/images-removebg-preview.png" },
    { name: "HOTEL FAIRFIELD MARRIOTT, IND", logo: "/Fairfield_by_Marriott_logo-removebg-preview.png" },
    { name: "SHERATON HOTEL, INDORE", logo: "/png-transparent-sheraton-hotels-resorts-hd-logo-removebg-preview.png" },
    { name: "SAYAJI HOTEL, INDORE", logo: "/images-removebg-preview (1).png" },
    { name: "HOTEL EFFOTEL, INDORE", logo: "/effotel-hotel-removebg-preview.png" },
    { name: "ENRISE BY SAYAJI, NEEMUCH", logo: "/images-removebg-preview (2).png" },
    { name: "BLUE LEAF HOTEL", logo: "/logo-1-removebg-preview.png" },
    { name: "HOTEL ANJUSHREE, UJJAIN", logo: "/cropped-anjushree-logo-removebg-preview.png" },
    { name: "HOTEL INFINITI", logo: "/images-removebg-preview (3).png" },
    { name: "HOTEL PRESIDENT", logo: "/images-removebg-preview (4).png" },
    { name: "HOTEL RAAS VRIDHAVAN", logo: "/images-removebg-preview (5).png" },
    { name: "THE DALY COLLEGE", logo: "/images-removebg-preview (6).png" },
    { name: "SRI SATYA SAI SCHOOL VIJAY NAGAR", logo: "/images-removebg-preview (7).png" },
    { name: "JAIN UTTAM BHOG & JAIN SWEETS", logo: "/images-removebg-preview (8).png" },
    { name: "KINGS COLLEGE", logo: "/images-removebg-preview (9).png" },
    { name: "HOTEL AMBASSADOR", logo: "/images-removebg-preview (10).png" },
  ];

  // Auto-scroll effect
  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (!isPaused && scrollRef.current) {
        setScrollPosition((prev) => {
          const newPosition = prev + 1;
          const maxScroll = scrollRef.current.scrollWidth / 3;
          return newPosition >= maxScroll ? 0 : newPosition;
        });
      }
    }, 25);

    return () => clearInterval(scrollInterval);
  }, [isPaused]);

  // Apply scroll position
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.style.transform = `translateX(-${scrollPosition}px)`;
    }
  }, [scrollPosition]);

  return (
    <div className="relative bg-gradient-to-b from-gray-50 via-white to-gray-50 py-4 md:py-6 lg:py-0 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 md:w-64 md:h-64 bg-[#155DFC] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 md:w-96 md:h-96 bg-[#155DFC] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-6 md:mb-8 lg:mb-1">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl font-extrabold mb-2 md:mb-0 tracking-tight">
            <span
              className="bg-gradient-to-r from-[#155DFC] via-[#1e6fff] to-[#155DFC] bg-clip-text text-transparent"
              style={{
                backgroundSize: '200% auto',
                animation: 'gradient 3s linear infinite',
              }}
            >
              OUR TRUSTED PARTNERS
            </span>
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-3 md:mb-4 px-4">
            Collaborating with industry leaders to deliver excellence
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="h-0.5 w-8 sm:w-12 md:w-16 lg:w-20 rounded-full" style={{ backgroundColor: '#155DFC' }}></div>
            <div className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full" style={{ backgroundColor: '#155DFC' }}></div>
            <div className="h-0.5 w-8 sm:w-12 md:w-16 lg:w-20 rounded-full" style={{ backgroundColor: '#155DFC' }}></div>
          </div>
        </div>

        {/* Logo Carousel */}
        <div className="relative">
          {/* Enhanced gradient overlays - responsive */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 md:w-32 lg:w-48 bg-gradient-to-r from-gray-50 via-white/90 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 md:w-32 lg:w-48 bg-gradient-to-l from-gray-50 via-white/90 to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling container */}
          <div
            className="overflow-hidden rounded-xl md:rounded-2xl py-2 md:py-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              ref={scrollRef}
              className="flex gap-4 sm:gap-6 md:gap-8 lg:gap-12 transition-transform duration-100 ease-linear"
              style={{ willChange: 'transform' }}
            >
              {/* Render logos 3 times for seamless loop */}
              {[...Array(3)].map((_, setIndex) =>
                partners.map((partner, idx) => (
                  <div
                    key={`${setIndex}-${idx}`}
                    className="flex-shrink-0 group relative"
                  >
                    {/* Card with responsive fixed dimensions */}
                    <div
                      className="bg-white rounded-lg md:rounded-xl shadow-md md:shadow-lg border-2 flex flex-col items-center justify-between p-3 sm:p-4 md:p-5 lg:p-6 transition-all duration-300 relative overflow-hidden"
                      style={{
                        filter: 'grayscale(100%)',
                        borderColor: '#e5e7eb',
                        width: '160px',
                        height: '140px',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.filter = 'grayscale(0%)';
                        e.currentTarget.style.borderColor = '#155DFC';
                        e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)';
                        e.currentTarget.style.boxShadow = '0 12px 24px rgba(21, 93, 252, 0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.filter = 'grayscale(100%)';
                        e.currentTarget.style.borderColor = '#e5e7eb';
                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                        e.currentTarget.style.boxShadow = '';
                      }}
                    >
                      {/* Animated corner accent */}
                      <div
                        className="absolute top-0 right-0 w-12 h-12 md:w-16 md:h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: 'linear-gradient(135deg, transparent 50%, rgba(21, 93, 252, 0.1) 50%)',
                        }}
                      ></div>

                      {/* Logo Container with responsive fixed height */}
                      <div className="flex items-center justify-center" style={{ height: '70px', width: '100%' }}>
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-w-full max-h-full object-contain relative z-10"
                        />
                      </div>

                      {/* Partner Name with responsive fixed height */}
                      <div className="w-full text-center border-t border-gray-100 pt-2" style={{ height: '50px' }}>
                        <h3 className="text-xs font-semibold text-gray-700 group-hover:text-[#155DFC] transition-colors duration-300 line-clamp-2 leading-tight">
                          {partner.name}
                        </h3>
                      </div>

                      {/* Hover glow effect */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                          background: 'radial-gradient(circle at center, rgba(21, 93, 252, 0.05) 0%, transparent 70%)',
                        }}
                      ></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Stats section - responsive */}
        <div className="mt-4 sm:mt-12 md:mt-16 lg:mt-2 mb-12 grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8 max-w-3xl mx-auto px-4">
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#155DFC] mb-1 md:mb-2">50+</div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600">Partners</div>
          </div>
          <div className="text-center border-x border-gray-200">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#155DFC] mb-1 md:mb-2">15+</div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600">Years</div>
          </div>
          <div className="text-center">
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#155DFC] mb-1 md:mb-2">98%</div>
            <div className="text-xs sm:text-sm md:text-base text-gray-600">Satisfaction</div>
          </div>
        </div>
      </div>

      {/* CSS for gradient animation */}
      <style jsx>{`
        @keyframes gradient {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        
        /* Mobile optimizations */
        @media (min-width: 640px) {
          .flex-shrink-0 > div {
            width: 200px !important;
            height: 170px !important;
          }
          .flex-shrink-0 > div > div:first-of-type {
            height: 90px !important;
          }
          .flex-shrink-0 > div > div:last-of-type {
            height: 55px !important;
          }
        }
        
        @media (min-width: 768px) {
          .flex-shrink-0 > div {
            width: 220px !important;
            height: 185px !important;
          }
          .flex-shrink-0 > div > div:first-of-type {
            height: 100px !important;
          }
        }
        
        @media (min-width: 1024px) {
          .flex-shrink-0 > div {
            width: 240px !important;
            height: 200px !important;
          }
          .flex-shrink-0 > div > div:first-of-type {
            height: 110px !important;
          }
          .flex-shrink-0 > div > div:last-of-type {
            height: 60px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PartnersShowcase;
