// import bg from "../../../assets/background.jpeg"
import { Link } from "react-router-dom"
import Copyright from "../../../components/Footer/Copyright"
import Navbar from "../../../components/Header/Navbar"
const Home = () => {
  return (
    <>
      <Navbar />
      <section
        className="relative w-full min-h-screen flex items-center bg-[#080808] bg-cover bg-center md:bg-right bg-no-repeat overflow-hidden text-[#f4f1ea] font-sans"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      >
        {/* Gradient Overlay for Readability */}
        <div
          className="absolute inset-0 z-1 bg-linear-to-b from-[#080808]/85 via-[#080808]/70 to-[#080808]/95 md:bg-linear-to-r md:from-[#080808]/95 md:via-[#080808]/80 md:to-transparent"
          aria-hidden="true"
        />

        {/* Main Container */}
        <div className="relative z-2 w-full max-w-1320px min-h-screen mx-auto px-6 py-8 md:px-[6%] md:py-10 flex flex-col justify-start md:justify-center">
          {/* Top-Left Brand Logo */}
          <header className="mb-12 md:mb-0 md:absolute md:top-9 md:left-[6%]">
            <a href="#home" className="inline-block">
              <img
                src=""
                alt="AKM Fragrance"
                className="h-70px md:h-92px w-auto block"
              />
            </a>
          </header>

          {/* Hero Copy & Actions */}
          <div className="max-w-580px mt-5 md:mt-16">
            <p className="text-[0.78rem] font-medium tracking-[2.2px] uppercase text-[#c8ad68] mb-18px">
              AKM Fragrance <span className="mx-2">|</span> The Signature Collection
            </p>

            <h1
              className="font-serif text-[3.2rem] sm:text-[4rem] md:text-[5.2rem] font-bold leading-[1.04] mb-22px text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #f3dc8a 0%, #c9a24b 50%, #9b762a 100%)",
              }}
            >
              Timeless
              <br />
              Luxury Scents
            </h1>

            <p className="text-[1.1rem] md:text-[1.15rem] font-light leading-[1.55] text-[#e5dfd1] mb-9 max-w-460px">
              Crafted attars and perfumes designed to leave a lasting impression.
            </p>

            {/* Buttons & Links */}
            <div className="flex flex-col items-start gap-18px">
              <Link
                to="/product"
                className="group inline-flex items-center gap-3 px-8 py-2  text-base font-semibold text-[#141006] rounded-md transition-all duration-300 hover:-translate-y-0.5 shadow-[0_6px_24px_rgba(212,175,55,0.25),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)]"
                style={{
                  background:
                    "linear-gradient(180deg, #ecd381 0%, #c9a148 55%, #b18830 100%)",
                }}
              >
                <span>Explore Collection</span>
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>

              <nav className="flex items-center mt-3 gap-3 text-[0.9rem]">
                <Link
                  to="/about"
                  className="text-[#a89978] hover:text-[#f3dc8a] transition-colors"
                >
                  Discover Our Story
                </Link>
                <span className="text-[#6b5f46] text-xs">&bull;</span>
                <Link
                  to="/product"
                  className="text-[#a89978] hover:text-[#f3dc8a] transition-colors"
                >
                  Shop Bestsellers
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <Copyright />
    </>
  )
}

export default Home