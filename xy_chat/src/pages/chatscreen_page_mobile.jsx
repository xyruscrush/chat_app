import React, { useState } from "react";
import { FaCamera, FaPlus, FaMusic, FaFile } from "react-icons/fa";
import { useLocation } from "react-router-dom";
export default function ChatScreen() {
  const [selectedPlus, setSelectedPlus] = useState(false);
  const [message, setMessage] = useState("");
  const location = useLocation();
  return (
     <>
    <div className={`w-full h-screen bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-surface)] to-[var(--color-secondary)] flex flex-col`}>
      <div className="h-[8vh] flex items-center gap-3 px-3 border-b border-[rgba(255,255,255,0.2)]">
        <img src="person-svgrepo-com.svg" alt="profile" className="h-[60%]" />
        <h1 className="roboto text-[var(--color-text)] text-base font-medium">
          {location.state.user}
        </h1>
      </div>

      <div className="flex-1 overflow-y-scroll hide-scrollbar p-4 space-y-2 text-[var(--color-text)]">
        {[...Array(20)].map((_, index) => (
          <div
            key={`msg-${index}`}
            className={`flex ${
              index % 2 !== 0 ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`px-3 py-2 rounded-2xl max-w-[70%] text-sm ${
                index % 2 === 0
                  ? "bg-[rgba(255,255,255,0.1)]"
                  : "bg-[var(--color-primary)] text-white"
              }`}
            >
              Message {index + 1}
            </div>
          </div>
        ))}
      </div>

      <div className="relative px-2 py-3 flex items-center gap-2 border-t border-[rgba(255,255,255,0.2)] bg-[rgba(0,0,0,0.2)]">
        <div
          id="plus_screen"
          className={`absolute bottom-[110%] left-[10%] w-[80%] grid grid-cols-3 gap-3 p-3 rounded-xl shadow-xl bg-[rgba(0,0,0,0.7)] transition-all duration-300 ${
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
              <Icon size={24} className="text-white" />
            </button>
          ))}
        </div>

        <button
          onClick={() => setSelectedPlus(!selectedPlus)}
          className="flex justify-center items-center w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] active:bg-[rgba(255,255,255,0.2)] transition"
        >
          <FaPlus size={18} className="text-white" />
        </button>

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full px-4 py-2 text-sm bg-[rgba(255,255,255,0.1)] text-[var(--color-text)] placeholder-[rgba(255,255,255,0.5)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />

        <button
          onClick={() => {
            if (message.trim()) {
              console.log("Send:", message);
              setMessage("");
            }
          }}
          className="px-4 py-2 rounded-full bg-[var(--color-primary)] text-white text-sm active:scale-95 transition"
        >
          Send
        </button>
      </div>
    </div>

        </>
  );
}
