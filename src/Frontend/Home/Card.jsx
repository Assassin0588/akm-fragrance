const Card = ({
  image,
  title,
  price,
  onCartClick,
  onImageClick,
}) => {
  return (
    <article className="@container z-10 flex h-full flex-col overflow-hidden rounded-md bg-neutral-1000 ring-1 ring-[#c8ad68] transition-all duration-500  hover:ring-[#c8ad68] shadow-lg hover:shadow-yellow-400/40 hover:scale-105">
      <div
        className={`aspect-3/2 w-full bg-contain bg-no-repeat  overflow-hidden bg-neutral-100 ${onImageClick ? "cursor-pointer" : ""}`}
        onClick={onImageClick}
      >
        {image ? (
          <img
            src={image}
            alt={title || "Card image"}
            className="size-full  object-contain transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-[#ecd381] text-xs text-[#ecd381] @3xs:text-sm">
            No Image
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 @3xs:p-5">
        <div className="flex flex-row justify-between ">
        <h3 className="text-sm sm:text-xl font-bold text-yellow-600 line-clamp-2 md:line-clamp-1 hover:underline hover:cursor-pointer">
          {title}
        </h3>
         </div>
        <p className="text-sm sm:text-base text-[#c8ad68] font-semibold mt-1  line-clamp-2">
          100ml
        </p>
       

        {/* Price & Action Buttons */}

        <div className="mt-auto gap-2.5 sm:pt-1  @3xs:flex-row @3xs:items-center @3xs:justify-between @3xs:gap-2">
          <span className="text-sm sm:text-lg font-bold whitespace-nowrap text-yellow-600">
            Price : </span>
            <span className="text-sm sm:text-lg font-bold whitespace-nowrap text-[#c8ad68]">
              {price}</span>
          

          {/* buy now */}

            <button
              type="button"
              onClick={() => window.open("https://wa.me/+923206733668", "_blank", "noopener,noreferrer")}
              className="w-full mt-2 flex justify-center gap-2 text-yellow-600 cursor-pointer rounded-lg hover:bg-yellow-600 px-3 py-1.5 text-sm font-bold whitespace-nowrap hover:text-black transition-colors duration-200 bg-white border border-yellow-600 active:bg-black @3xs:flex-none @3xs:px-3.5 @3xs:py-2">
              Buy Now
            </button>

            {/* add to cart */}
            
            <button
              type="button"
              title="Add to cart"
              aria-label="Add to cart"
              className="w-full mt-2 flex justify-center gap-2 text-yellow-600 cursor-pointer rounded-lg hover:bg-yellow-600 px-3 py-1.5 text-sm font-bold whitespace-nowrap hover:text-black transition-colors duration-200 bg-white border border-yellow-600 active:bg-black @3xs:flex-none @3xs:px-3.5 @3xs:py-2"
              onClick={onCartClick}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <div>Add to Cart</div>
              
            </button>
          </div>
        </div>
    </article>
  )
}

export default Card
