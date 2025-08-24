export default function Dashboard_page_mobile() {
    
return
(
    <>
<div className="relative  h-screen w-full overflow-hidden">
        <div
          className=" w-full h-screen p-3 transform duration-500 bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-surface)] to-[var(--color-secondary)] ${
            "
            >
          <div className="relative w-full h-full rounded-3xl p-4 shadow-md backdrop-blur-md bg-[rgba(255,255,255,0.1)]">
            <button className="right-[5%] absolute text-[rgba(255,255,255,0.6)] hover:text-white transition duration-300">
              <FaCog
                size={20}
                onClick={() => {
                    Navigate("/setting");
                }}
                />
            </button>
            <div className="w-full h-full flex flex-col gap-4">
              <div className="flex justify-center items-center">
                <h1 className="roboto text-2xl font-bold tracking-wide text-[var(--color-text)]">
                  xy_chat
                </h1>
              </div>

              <div className="relative">
                <img
                  src="search-svgrepo-com.svg"
                  className="absolute w-5 h-5 left-3 top-1/2 transform -translate-y-1/2 opacity-60 invert"
                  alt="search icon"
                  />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-[rgba(255,255,255,0.05)] text-[var(--color-text)] placeholder-[rgba(255,255,255,0.4)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] caret-[var(--color-primary)]"
                  />
              </div>

              <div className="flex justify-between text-sm font-medium px-1 text-[rgba(255,255,255,0.4)]">
                {["ACTIVE NOW", "ALL", "FAVORITES"].map((label) => (
                    <button
                    key={`mobile-tab-${label}`}
                    className="hover:text-white transition duration-300"
                    >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2 flex-1 overflow-y-auto hide-scrollbar pb-4 text-[rgba(255,255,255,0.7)]">
                {[...Array(100)].map((_, index) => (
                    <div
                    key={`mobile-user-${index}`}
                    className="p-3 rounded-xl flex items-center text-sm shadow-sm transition duration-200 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)]"
                    onClick={() => {
                        Navigate("/chatscreen", { state: { user: 123 } });
                    }}
                    >
                    sdf {index + 1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
                </>      
)
}