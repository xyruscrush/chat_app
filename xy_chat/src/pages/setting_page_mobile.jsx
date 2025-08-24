import React, { useState ,useEffect} from "react";
import {
  FaUser,
  FaLock,
  FaComment,
  FaCog,
  FaBell,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";
import ProfileField from "../components/profilefield_mobile";
import TwoFAToggle from "../components/togglefield_mobile";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { 
  setFullName,
  setDateOfBirth,
  setPhoneNo,
  setEnabled2FA,
  setPushNotification,
  setSmartTextSuggestion,
  setAutoTextCorrection,
  setTheme
} from "../features/user/userInfoSlice";
const themes = [
  "default-theme",
  "modern-dark-blue-theme",
  "modern-dark-purple-theme",
  "modern-dark-teal-theme",
  "modern-dark-red-theme",
  "modern-dark-green-theme",
  "modern-dark-orange-theme",
];
  const sections = [
    { label: "My Profile", icon: FaUser },
    { label: "Security", icon: FaLock },
    { label: "Chat", icon: FaComment },
    { label: "Preference", icon: FaCog },
    { label: "Notification", icon: FaBell },
    { label: "Logout", icon: FaSignOutAlt },
  ];
export default function MobileSetting() {
  const dispatch = useDispatch();
  const Navigate=useNavigate();

  const {
    fullName,
    phoneNo,
    dateOfBirth,
    enabled2FA,
    pushNotification,
    smartTextSuggestion,
    autoTextCorrection,
    theme
  } = useSelector(state => state.userInfo);

  const [openSection, setOpenSection] = useState(null);


  useEffect(() => {
    themes.forEach((t) => {
      document.documentElement.classList.remove(t);
    });

    if (theme !== "default-theme") {
      document.documentElement.classList.add(theme);
    }
  }, [theme]);
  

  return (
    <div
      className=" w-full h-screen p-4 z-30 transform transition-transform duration-500 bg-gradient-to-br from-[var(--color-bg)] via-[var(--color-surface)] to-[var(--color-secondary)] ${
        "
    >
      <div className="relative w-full h-full rounded-3xl p-4 shadow-md backdrop-blur-md bg-[rgba(255,255,255,0.05)] overflow-y-auto hide-scrollbar">
     
        <button
          className="absolute top-4 right-4 text-[rgba(255,255,255,0.6)] hover:text-white transition duration-300"
          onClick={() => {
            if(openSection){setOpenSection(null);
            }
            else{
              Navigate("/dashboard");
            }
          }}
        >
          <FaTimes size={20} />
        </button>

        {!openSection ? (
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold text-center text-[var(--color-text)] mb-6">
              Settings
            </h1>
            {sections.map((section) => (
              <button
                key={section.label}
                onClick={() => setOpenSection(section.label)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl transition hover:bg-[var(--color-accent)]/20 w-full text-left text-[var(--color-text)]"
              >
                <section.icon size={20} />
                {section.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <h1 className="text-xl font-bold text-[var(--color-text)]">{openSection}</h1>

            {openSection === "My Profile" && (
              <div className="flex flex-col gap-4">
                <ProfileField
                  label="Full Name"
                  value={fullName}
                  placeholder="Change your full name here"
                  setvalue={(val) => dispatch(setFullName(val))}
                  type="text"
                />
                <ProfileField
                  label="Phone No"
                  value={phoneNo}
                  placeholder="Change your phone number"
                  setvalue={(val) => dispatch(setPhoneNo(val))}
                  type="tel"
                />
                <ProfileField
                  label="Date Of Birth"
                  value={dateOfBirth}
                  placeholder="Change your date of birth"
                  setvalue={(val) => dispatch(setDateOfBirth(val))}
                  type="date"
                />
              </div>
            )}

            {openSection === "Security" && (
              <TwoFAToggle
                label="Enable or Disable 2FA"
                value={enabled2FA}
                setValue={(val) => dispatch(setEnabled2FA(val))}
              />
            )}

            {openSection === "Chat" && (
              <div className="flex flex-col gap-4">
                <TwoFAToggle
                  label="Automatic Text Correction"
                  value={autoTextCorrection}
                  setValue={(val) => dispatch(setAutoTextCorrection(val))}
                />
                <TwoFAToggle
                  label="Smart Text Suggestion"
                  value={smartTextSuggestion}
                  setValue={(val) => dispatch(setSmartTextSuggestion(val))}
                />
              </div>
            )}

            {openSection === "Preference" && (
              <div className="flex flex-col gap-2">
                <h1 className="font-bold text-lg text-[var(--color-text)]">Theme:</h1>
                <select
                  onChange={(e) => dispatch(setTheme(e.target.value))}
                  value={theme}
                  className="px-4 py-2 rounded-lg bg-[var(--color-surface)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                >
                  <option value="default-theme">Default</option>
                  <option value="modern-dark-purple-theme">Modern Dark Purple</option>
                  <option value="modern-dark-teal-theme">Modern Dark Teal</option>
                  <option value="modern-dark-red-theme">Modern Dark Red</option>
                  <option value="modern-dark-green-theme">Modern Dark Green</option>
                  <option value="modern-dark-orange-theme">Modern Dark Orange</option>
                </select>
              </div>
            )}

            {openSection === "Notification" && (
              <TwoFAToggle
                label="Push Notifications"
                value={pushNotification}
                setValue={(val) => dispatch(setPushNotification(val))}
              />
            )}

            {openSection === "Logout" && (
              <button className="px-4 py-3 rounded-xl bg-red-600 text-white font-bold">
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
