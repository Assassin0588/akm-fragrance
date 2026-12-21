import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/akm logo.jpeg'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  // Prevent background scrolling when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Product', path: '/product' },
    { title: 'About', path: '/about' },
    { title: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/home')) {
      return true
    }
    return location.pathname === path
  }
  return (
    <header className="z-50 fixed top-0 left-0 right-0 w-full bg-linear-to-r  from-black to-black text-gray-100 shadow-sm shadow-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-16 w-full">
          {/* Left: Brand Logo */}
          <div className="flex items-center flex-1">
            <Link
              to="/"
              className="flex items-center gap-2.5 text-base sm:text-xl md:text-2xl font-bold tracking-tight text-white hover:text-gray-200 transition-colors"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-black ring-2 ring-amber-300/75 shadow-md shrink-0">
                <img
                  src={logo}
                  alt="Akm Fragrance"
                  className="w-full h-full object-cover object-center scale-[1.15]"
                />
              </div>
              <span className="text-[#ecd381] font-bold drop-shadow-xs">AKM Fragrance</span>
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center justify-center space-x-6 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path}
                className={`font-medium transition-all duration-200 px-4 py-1.5 rounded-md text-sm tracking-wide uppercase ${isActive(link.path)
                  ? 'bg-[#c8ad68]/25 text-white font-semibold backdrop-blur-sm border border-[#c8ad68] shadow-sm'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Right: Cart Button & Mobile Hamburger */}
          <div className="flex items-center justify-end gap-3 flex-1">
            <Link
              to="/add"
              title="Add to cart"
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${location.pathname === '/add'
                ? 'bg-[#c8ad68]/25 text-white font-semibold backdrop-blur-sm border border-[#c8ad68] shadow-sm'
                : 'text-gray-300 hover:bg-white/10 hover:text-white border border-[#ecd381]/20'
                }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="hidden sm:inline">Add to Cart</span>
            </Link>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-md hover:bg-white/10 focus:outline-none cursor-pointer text-gray-200"
                aria-label="Open Sidebar Menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Left-Side Drawer Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ${isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
          }`}
      >
        {/* Backdrop Overlay */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sidebar Panel sliding from the left */}
        <div
          className={`fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-linear-to-b from-black to-black text-white shadow-2xl flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out z-10 ${isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          {/* Top content */}
          <div>
            {/* Header with Title & Close (X) button */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-400/20 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-xl overflow-hidden bg-black ring-2 ring-amber-300/75 shadow-md shrink-0">
                  <img
                    src={logo}
                    alt="Akm Fragrance"
                    className="w-full h-full object-cover object-center scale-[1.15]"
                  />
                </div>
                <span className="text-lg font-bold text-white">Akm Fragrance</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Sidebar"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Navigation Links inside Sidebar */}
            <nav className="space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${isActive(link.path)
                    ? 'bg-white/15 text-white font-bold shadow-sm border border-white/20'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  {link.title}
                </Link>
              ))}

              {/* Cart Link in Sidebar */}
              <Link
                to="/add"
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${location.pathname === '/add'
                  ? 'bg-white/15 text-white font-bold shadow-sm border border-white/20'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>My Cart</span>
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
export default Navbar
