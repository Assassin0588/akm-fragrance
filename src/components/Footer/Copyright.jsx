const Copyright = () => {
  const year = new Date().getFullYear()

  const promoItems = [
    {
      title: "Shipping All Over Pakistan",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          <path d="M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5" />
          <path d="M3 9l4 0" />
        </svg>
      ),
    },
    {
      title: "Exclusive Discounts",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M3 8m0 1a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z" />
          <path d="M12 8l0 13" />
          <path d="M19 12v7a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-7" />
          <path d="M7.5 8a2.5 2.5 0 0 1 0 -5a4.8 8 0 0 1 4.5 5a4.8 8 0 0 1 4.5 -5a2.5 2.5 0 0 1 0 5" />
        </svg>
      ),
    },
    {
      title: "4.6 star rating",
      icon: (
        <svg
          className="w-5 h-5 "
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" />
        </svg>
      ),
    },
  ]

  return (
    <footer className="w-full bg-black border-t border-[#c8ad68]/30 mt-auto">
      {/* Promo Features Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
          {promoItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center gap-2 p-2.5 sm:p-3 rounded-lg bg-[#ecd381] cursor-pointer border border-black hover:bg-[#c2ad7a] transition-colors text-center"
            >
              <div className="text-black">
                {item.icon}
              </div>
              <span className="text-xs sm:text-sm font-medium text-black">
                {item.title}
              </span>
            </div>
          ))}
        </div>

        {/* Contact Info Strip */}
        <div className="mt-6 pt-5 border-t border-[#c8ad68]/25 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
          <a
            href="https://wa.me/923206733668"
            target="_blank"
            className="flex items-center justify-center sm:justify-start gap-2.5 text-xs sm:text-sm text-[#e5dfd1] hover:text-[#ecd381] transition-colors"
          >
            <svg className="w-4 h-4 text-[#c8ad68] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>0320-6733668</span>
          </a>

          <a
            href="https://www.instagram.com/akm_fragrance"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 text-xs sm:text-sm text-[#e5dfd1] hover:text-[#ecd381] transition-colors"
          >
            <svg className="w-4 h-4 text-[#c8ad68] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>@akm_fragrance</span>
          </a>

          <div className="flex items-center justify-center sm:justify-end gap-2.5 text-xs sm:text-sm text-[#e5dfd1]">
            <svg className="w-4 h-4 text-[#c8ad68] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Misaqulmal, Nishatabad, Faisalabad, Pakistan.</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Portfolio Bar */}
      <div className="border-t border-[#c8ad68]/40 bg-neutral-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="text-[#c8ad68] text-center sm:text-left">
            &copy; {year} AKM Fragrance. All rights reserved.
          </p>

          <a
            href="https://muhammad-awais-xi.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-[#a89978] hover:text-[#ecd381] transition-colors"
          >
            <span>Developed by</span>
            <span className="font-semibold text-[#ecd381] underline decoration-[#c8ad68]/50 underline-offset-4 group-hover:decoration-[#ecd381]">
              Muhammad Awais
            </span>
            <svg
              className="w-3.5 h-3.5 text-[#c8ad68] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Copyright
