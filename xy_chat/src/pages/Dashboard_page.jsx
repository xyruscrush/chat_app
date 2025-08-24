import "../index.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCamera, FaPlus, FaMusic, FaFile, FaCog } from "react-icons/fa";

import Setting from "./setting_page";

const themes = [
  "default-theme",
  "modern-dark-blue-theme",
  "modern-dark-purple-theme",
  "modern-dark-teal-theme",
  "modern-dark-red-theme",
  "modern-dark-green-theme",
  "modern-dark-orange-theme",
];
const section = [
  "My Profile",
  "Security",
  "Chat",
  "Preference",
  "Notification",
  "Logout",
];

function DashboardPage() {
  const Navigate = useNavigate();
  const [selectedsection, setSelectedsection] = useState(null);
  const [settingScreen, setSettingScreen] = useState(false);
  const [selectedPlus, setSelectedPlus] = useState(false);

  return (
    <>
      <div
        className=" roboto
    bg-gradient-to-br
    from-[var(--color-bg)]
    via-[var(--color-surface)]
    to-[var(--color-muted)]
    w-full h-screen p-6 relative"
      >
        <Setting
          settingScreen={settingScreen}
          selectedsection={selectedsection}
          setSelectedsection={setSelectedsection}
        />

        <div className="w-full h-full grid grid-cols-3 gap-4 rounded-lg">
          <div
            className="rounded-xl shadow-xl border p-4 overflow-auto backdrop-blur-md
        bg-[var(--color-text)]/10
        border-[var(--color-text)]/10
        transition duration-300 ease-in-out
        hover:bg-[var(--color-text)]/20 hover:border-[var(--color-text)]/20"
          >
            <div className="w-full h-full flex flex-col overflow-auto ">
              <div className="flex items-center gap-3 px-[10%] mb-4 overflow-auto">
                <img src="person-svgrepo-com.svg" className="w-10 h-10" />
                <h1
                  className="text-lg font-semibold 
              text-[var(--color-text)]/40
              transition duration-300 ease-in-out
              hover:text-[var(--color-text)]/70"
                >
                  Xyrus Crush
                </h1>
              </div>

              <div className="relative w-full mb-4">
                <img
                  src="search-svgrepo-com.svg"
                  className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 opacity-60"
                />
                <input
                  type="text"
                  placeholder="Search"
                  className="pl-10 pr-4 py-2 text-sm rounded-md w-full
              bg-[var(--color-text)]/5
              text-[var(--color-text)]/80
              placeholder-[var(--color-text)]/40
              focus:outline-none focus:ring-2 focus:ring-[var(--color-text)]/20
              transition duration-300 ease-in-out
              hover:bg-[var(--color-text)]/10"
                />
              </div>

              <div
                className="flex justify-between items-center text-sm font-medium mb-2 px-1
            text-[var(--color-text)]/40
            transition duration-300 ease-in-out gap-x-3 "
              >
                {["ACTIVE NOW", "ALL", "FAVORITES"].map((label) => (
                  <a
                    key={`desktop-tab-${label}`}
                    href="#"
                    className="hover:text-[var(--color-text)] hover:text-opacity-100 transition duration-300 text-md"
                  >
                    {label}
                  </a>
                ))}
              </div>

              <div className="flex-1 pt-2 flex flex-col gap-y-2 w-full overflow-y-auto hide-scrollbar"></div>
            </div>
          </div>

          <div
            className="col-span-2 rounded-xl shadow-xl border p-4 flex flex-col overflow-y-auto backdrop-blur-md
        bg-[var(--color-surface)]
        border-[var(--color-text)]/10
        transition duration-300 ease-in-out
        hover:border-[var(--color-text)]/20"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--color-text)]/10">
              <div className="flex items-center gap-4">
                <img src="person-svgrepo-com.svg" className="w-10 h-10" />
                <span className="text-lg font-semibold text-[var(--color-text)]">
                  Chat with Xyrus
                </span>
              </div>
              <button
                className="text-[var(--color-text)]/60 hover:text-[var(--color-text)] transition duration-300"
                onClick={() => {
                  setSettingScreen(!settingScreen);
                }}
              >
                <FaCog size={20} />
              </button>
            </div>

            <div
              id=""
              className="flex-1 overflow-y-auto mt-4 hide-scrollbar space-y-3 pr-2"
            ></div>

            <div className="relative mt-4 flex items-center gap-2">
              <div
                className={`absolute  bottom-[110%] left-[10%] w-[60%] grid grid-cols-3 gap-3 p-3 rounded-xl shadow-xl bg-[rgba(0,0,0,0.7)] transition-all duration-300 
                ${
                  selectedPlus
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-90 pointer-events-none"
                }`}
              >
                {[FaCamera, FaFile, FaMusic].map((Icon, idx) => (
                  <button
                    key={`plus-icon-${idx}`}
                    className="flex justify-center items-center p-3 rounded-lg bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.2)] transition"
                  >
                    <Icon size={24} className="text-white"></Icon>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setSelectedPlus(!selectedPlus)}
                className="flex justify-center items-center rounded-full  bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.2)] transition w-10 h-10"
              >
                <FaPlus size={20} className="text-white"></FaPlus>
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 rounded-lg px-4 py-2
            focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]
            bg-[var(--color-text)]/10
            text-[var(--color-text)]
            placeholder-[var(--color-text)]/50 text-sm
            transition duration-300 ease-in-out
            hover:bg-[var(--color-text)]/20"
              />
              <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary)]/90 transition text-sm">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}

export default DashboardPage;
