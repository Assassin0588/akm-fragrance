import { useState } from 'react'
import { Link } from 'react-router-dom'
import { message } from 'antd'
import Navbar from "../../components/Header/Navbar";
import Copyright from "../../components/Footer/Copyright";

const Add = () => {
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cart')) || [])

  const handleRemove = (id) => {
    const updated = cartItems.filter((item) => item.id !== id)
    setCartItems(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
    message.info('Item removed from cart')
  }

  const handleClear = () => {
    setCartItems([])
    localStorage.removeItem('cart')
    message.success('Cart cleared')
  }

  return (
    <div className="min-h-screen flex flex-col pt-16 bg-neutral-950">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full ">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#ecd381]">Your Cart</h1>
            <p className="text-[#ecd381] mt-1">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your basket
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={handleClear}
              className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-neutral-900 rounded-xl shadow-sm p-12 text-center border border-[#91752e]">
            <div className="w-16 h-16 bg-[#c8ad68]/25 text-[#91752e] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-[#ecd381]">Your basket is empty</h3>
            <p className="text-[#ecd381] text-sm mt-1 mb-6">Looks like you haven't added any items yet.</p>
            <Link
              to="/home"
              className="inline-block bg-[#917c38] hover:bg-[#7a6028] text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid transition-all duration-300 cursor-pointer grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="container z-10 flex h-full flex-col overflow-hidden rounded-md bg-neutral-1000 ring-1 ring-[#c8ad68] transition-all duration-500  hover:ring-[#c8ad68] shadow-lg hover:shadow-yellow-400/40 hover:scale-105"
              >
                {item.image && (
                  <div className="aspect-3/2 w-full bg-gray-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm sm:text-lg text-yellow-600">{item.title}</h3>
                  </div>
                  <div className="justify-between md:pt-4 md:pb-4 pt-1 pb-2">
                    <div>
                      <span className="text-sm sm:text-lg font-bold whitespace-nowrap text-yellow-600">
                        Price : </span>
                      <span className="text-sm sm:text-lg font-bold whitespace-nowrap text-[#c8ad68]">{item.price}</span>
                    </div>

                  </div>
                  <button
                    type="button"
                    onClick={() => window.open(item.link || 'https://wa.me/03206733668', '_blank', 'noopener,noreferrer')}
                    className="bg-white border border-yellow-600 text-yellow-600 text-xs sm:text-sm font-bold hover:bg-yellow-600 hover:text-black px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Buy now
                  </button>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className=" mt-2 w-full bg-white border border-red-600 text-red-600 text-xs sm:text-sm font-bold hover:bg-red-600 hover:text-black px-4 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Copyright />
    </div>
  )
}

export default Add
