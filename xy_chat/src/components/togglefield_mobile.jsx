import React from "react";

export default function TwoFAToggle({ label, value, setValue }) {
  return (
    <div className="flex justify-between items-center px-4 py-3 bg-[rgba(255,255,255,0.05)] rounded-xl">
      <span className="text-[var(--color-text)] text-sm">{label}</span>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={() => setValue(!value)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-[var(--color-surface)] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[var(--color-primary)] rounded-full peer peer-checked:bg-[var(--color-primary)] transition-all duration-300"></div>
        <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md peer-checked:translate-x-5 transition-transform duration-300"></div>
      </label>
    </div>
  );
}
