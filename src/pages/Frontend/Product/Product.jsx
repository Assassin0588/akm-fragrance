import { useState } from "react"
import { message } from "antd"
import Navbar from "../../../components/Header/Navbar"
import Copyright from "../../../components/Footer/Copyright"
import Card from "../Home/Card";
import creed from '../../../assets/creed.jpeg'
import myself from '../../../assets/myself.jpeg'
import janan from '../../../assets/janan.jpeg'
import sport from '../../../assets/sport.jpeg'
import coolwater from '../../../assets/coolwater.jpeg'
import creed2 from '../../../assets/creedaventus.jpeg'
import ghulaf from '../../../assets/ghulaf.jpeg'
import husn from '../../../assets/husn.jpeg'
import ofc from '../../../assets/officeman.jpeg'
import white from '../../../assets/whiteoud.jpeg'
import zarar from '../../../assets/zarar.jpeg'


const products = [
  {
    id: 1,
    image: creed,
    title: "Aventus creed.",
    // description: "Advanced Mitochondrial Formula is a nutritional supplement designed to complement your wellness routine with a focus on cellular energy and vitality. Explore the formula and ingredient information to learn how it may fit alongside your everyday habits for healthy aging and an active lifestyle.",
    price: "166.63$  ",
    link: "https://www.advancedbionutritionals.com/DS24/Advanced-Mitochondrial/Too-Tired-To-Enjoy-It/HD.htm#aff=asimali873521aa76",
  },
  {
    id: 2,
    image: myself,
    title: "Myself",
    // description: "CleanseSana is a supplement featuring plant compounds and live bacterial cultures, presented for people interested in digestive wellness and a thoughtful daily routine. Review the product details and ingredients to see whether it matches your personal preferences and wellness goals.",
    price: "155.10$ ",
    link: "https://cleansesana.com/cleansesana-pdp-fe#aff=asimali873521aa76",
  },
  {
    id: 3,
    image: janan,
    title: "Janan Sports.",
    // description: "CircO2 is marketed as an oxygen-booster and circulation-support supplement. It is positioned for adults interested in supporting healthy circulation, stamina, and an active lifestyle. Explore the product details and ingredients before deciding whether it belongs in your wellness routine.",
    price: "128.64$ ",
    link: 'https://www.advancedbionutritionals.com/DS24/Nitric-Oxide-Supplements/Superhuman-At-70/HD.htm#aff=asimali873521aa76',
  },
  {
    id: 4,
    image: creed2,
    title: "Aventus creed.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 5,
    image: zarar,
    title: "Zarar.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 6,
    image: sport,
    title: "Janan Sports.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 7,
    image: white,
    title: "White Oud.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 8,
    image: ofc,
    title: "Office For Men",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 9,
    image: husn,
    title: "Husn-e-Yousaf.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 10,
    image: coolwater,
    title: "Cool Water.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
  {
    id: 11,
    image: ghulaf,
    title: "Ghulaf-e-Kaaba.",
    // description: "The Official Smoothie Diet is a 21-day digital program built around smoothie recipes and simple, practical meal ideas. It is designed for people who want an approachable structure, more fruit-and-vegetable options, and a straightforward way to explore smoothie-based meals.",
    price: "26.83$ ",
    link: "https://official.smoothiediet.com/#aff=asimali873521aa76"
  },
 
]

const Product = () => {
  const [selectedProduct, setSelectedProduct] = useState(null)

  const handleCartClick = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || []
    const exists = cart.find((item) => item.id === product.id)
    if (!exists) {
      cart.push(product)
      localStorage.setItem("cart", JSON.stringify(cart))
    }
    message.success("Item added to cart!")
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 w-full max-w-full overflow-x-hidden pt-16">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 w-full">
        <div className="text-center mb-6 sm:mb-8 px-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-black">Welcome to Akm Fragrance</h1>
          <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">Explore our most popular products.</p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 w-full">
          {products.map((product) => (
            <Card
              key={product.id}
              image={product.image}
              title={product.title}
              description={product.description}
              price={product.price}
              badge={product.badge}
              buttonText="Buy Now"
              onButtonClick={() => window.open(product.link, '_blank')}
              onCartClick={() => handleCartClick(product)}
              onImageClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </main>
      <Copyright />

      {/* Right Sidebar / Mobile Fullscreen Overlay */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setSelectedProduct(null)}
          />

          {/* Sidebar (Full screen on mobile, right side drawer on desktop) */}
          <div className="relative z-10 w-full md:w-1/2 md:max-w-2xl h-full bg-white shadow-2xl flex flex-col overflow-y-auto animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="text-right p-4 border-b border-gray-100 sticky top-0 bg-white z-10">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Image */}
            <div className="px-4 pt-4">
              <div className="relative w-full aspect-3/2 rounded-xl shadow-sm overflow-hidden bg-gray-100 border border-gray-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base sm:text-lg text-green-700">Title</h3>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 line-clamp-3 mb-3">
                  {selectedProduct.title}
                </h2>
                <h3 className="font-bold text-base sm:text-lg  text-green-700">Description</h3>
                <p className="text-gray-600 text-justify text-sm sm:text-base leading-relaxed mb-4">
                  {selectedProduct.description}
                </p>
                <h3 className="font-bold text-base sm:text-lg text-green-700"></h3>
                <span className="inline-block text-xl sm:text-2xl font-extrabold text-green-700">
                  {selectedProduct.price}
                </span>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-gray-100 mt-auto">
                <button
                  type="button"
                  onClick={() => window.open(selectedProduct.link, '_blank')}
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer text-lg"
                >
                  Buy now
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleCartClick(selectedProduct)
                    setSelectedProduct(null)
                  }}
                  className="w-full bg-green-700 hover:bg-green-800 active:bg-green-900 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Add to Cart
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition-colors cursor-pointer text-sm"
                >
                  Back to browsing
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Product
