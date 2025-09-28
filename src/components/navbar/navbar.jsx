export function Navbar({ cartCount ,onBack}) {
  return (
    <nav className="relative bg-blue-900 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-center">
          <div className="absolute left-0">
            <h1 className="text-2xl font-semibold text-white">BIG BAZAAAR </h1>
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-4">
              <a onClick={()=>{
                onBack("homepage");
              }}
                href="#"
                className="rounded-md  px-3 py-2 text-sm font-medium text-white"
              >
                HOMEPAGE
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
              >
                MENS
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
              >
                WOMENS
              </a>
              <a onClick={()=>{
                onBack("offers");
              }}
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
              >
                OFFERS
              </a>
            </div>
          </div>

          <div className="absolute right-0 flex items-center gap-x-3">
            <input
              type="text"
              id="search-navbar"
              className="block w-44 p-2 ps-5 text-sm text-blue-900 border border-blue-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-blue-700 dark:border-blue-600 dark:placeholder-blue-100 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              placeholder="Search..."
            />
            <button onClick={()=>{
                onBack("cart");
              }}
              type="button"
              className="relative mt-2 mx-4 rounded-full p-1 text-gray-400 hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
              aria-label="Cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25h9.379a1.5 1.5 0 001.447-1.118l1.622-6.324a.75.75 0 00-.728-.933H6.231m0 0L5.25 4.5m.981 1.5l1.5 6h8.25"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
