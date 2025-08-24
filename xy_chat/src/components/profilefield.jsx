import React from "react";
import { FaPaperPlane } from "react-icons/fa";
import { useState } from "react";
function ProfileField({ label, value, setvalue, placeholder, type }) {
  const [inputValue, setInputValue] = useState("");
  
  return (
    <div className=" flex flex-col">
      <div className="flex-1">
        <p className="mb-1 text-[var(--color-muted)]">
          {label}:{"  "}
          <span className="text-md font-bold">{value}</span>
        </p>
      </div>
      <div className="relative w-full p-2 flex-1">
        <div className="absolute right-0 cursor-pointer z-20">
          
          <FaPaperPlane
            onClick={(e) => {
              e.preventDefault();
              setvalue(inputValue);
              setInputValue("");
            }}
            className="text-[var(--color-accent)]"
            
            size={20}
          />
        </div>
        <input
          className="pr-[8%] px-[2%]  w-full absolute rounded-lg  focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]  text-[var(--color-muted)] bg-[var(--color-muted)]/20 placeholder:text-[var(--color-muted)]"
          placeholder={placeholder}
          type={type}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
        ></input>
      </div>
    </div>
  );
}

export default ProfileField;
