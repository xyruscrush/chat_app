import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function ProfileField({ label, value, setvalue, placeholder, type }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="flex flex-col w-full">
      
      <div className="mb-2">
        <p className="text-sm text-[var(--color-muted)]">
          {label}:{" "}
          <span className="text-base font-bold break-words">{value}</span>
        </p>
      </div>

    
      <div className="flex items-center w-full gap-2 p-2 bg-[var(--color-muted)]/10 rounded-lg">
        <input
          className="flex-1 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm text-[var(--color-text)] bg-transparent placeholder:text-[var(--color-muted)]"
          placeholder={placeholder}
          type={type}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          className="p-2 rounded-lg hover:bg-[var(--color-accent)]/20 active:scale-95 transition"
          onClick={(e) => {
            e.preventDefault();
            setvalue(inputValue);
            setInputValue("");
          }}
        >
          <FaPaperPlane size={18} className="text-[var(--color-accent)]" />
        </button>
      </div>
    </div>
  );
}

export default ProfileField;
