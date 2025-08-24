import React, { useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";

import {
  FaUser,
  FaCog,
  FaLock,
  FaComment,
  FaBell,
  FaSignOutAlt,
} from "react-icons/fa";
import ProfileField from "../components/profilefield";
import TwoFAToggle from "../components/togglefield";
import {setFullName,setDateOfBirth,setAutoTextCorrection,setPushNotification,setSmartTextSuggestion,setTheme,setPhoneNo,setEnabled2FA} from "../features/user/userInfoSlice.jsx";
const themes = [
  "default-theme",
  "modern-dark-blue-theme",
  "modern-dark-purple-theme",
  "modern-dark-teal-theme",
  "modern-dark-red-theme",
  "modern-dark-green-theme",
  "modern-dark-orange-theme",
];
export default function Setting({settingScreen,selectedsection,setSelectedsection}) {
const {fullName,dateOfBirth,phoneNo,enabled2FA,pushNotification,smartTextSuggestion,autoTextCorrection,theme}=useSelector(state=> state.userInfo);
const dispatch=useDispatch();  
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
      className={`bg-gradient-to-br
     bg-[var(--color-bg)] shadow-2xl p-2  rounded-xl
    h-[80vh] w-[80%] absolute top-[10%] left-[10%] z-20 ${
      settingScreen ? "" : "hidden"
    }`}
    >
      <div className="w-full h-full grid grid-cols-3 p-2 gap-4">
        <div className="rounded-lg bg-[var(--color-surface)] flex flex-col">
          <div className="w-full p-4">
            <h1 className="mb-6 text-[var(--color-text)] text-xl font-bold ">
              Setting
            </h1>
          </div>

          <div
            className="text-[var(--color-muted)]
              p-3 w-full h-[60%] justify-between items-center mb-2"
          >
            <div
              onClick={() => {
                setSelectedsection("My Profile");
              }}
              className="cursor-pointer px-2 hover:bg-[var(--color-accent)]/20 h-[20%] flex flex-row gap-2  items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaUser size={20}></FaUser>
              <h1>My Profile</h1>
            </div>
            <div
              onClick={() => {
                setSelectedsection("Security");
              }}
              className="cursor-pointer px-2 hover:bg-[var(--color-accent)]/20 h-[20%] flex flex-row gap-2 items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaLock size={20}></FaLock>
              <h1>Security</h1>
            </div>
            <div
              onClick={() => {
                setSelectedsection("Chat");
              }}
              className=" cursor-pointer px-2 hover:bg-[var(--color-accent)]/20   h-[20%] flex flex-row gap-2 items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaComment size={20}></FaComment>
              <h1>Chat</h1>
            </div>
            <div
              onClick={() => {
                setSelectedsection("Preference");
              }}
              className="cursor-pointer px-2 hover:bg-[var(--color-accent)]/20 h-[20%] flex flex-row gap-2 items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaCog size={20}></FaCog>
              <h1>Preference</h1>
            </div>
            <div
              onClick={() => {
                setSelectedsection("Notification");
              }}
              className="cursor-pointer px-2 hover:bg-[var(--color-accent)]/20 h-[20%] flex flex-row gap-2 items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaBell size={20}></FaBell>
              <h1>Notification</h1>
            </div>
            <div
              onClick={() => {
                setSelectedsection("Lgout");
              }}
              className="cursor-pointer px-2 hover:bg-[var(--color-accent)]/20 h-[20%] flex flex-row gap-2 items-center rounded-lg transition-transform hover:scale-102 duration-300"
            >
              <FaSignOutAlt size={20}></FaSignOutAlt>
              <button>Logout</button>
            </div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-[var(--color-surface)] col-span-2 overflow-y-auto overflow-hidden hide-scrollbar h-full ">
          {selectedsection == "My Profile" && (
            <div className="h-full flex flex-col px-[15%]  ">
              <div className="flex-3 flex justify-center items-center">
                <FaUser size={80}></FaUser>
              </div>
              <div className="flex-1">
                <ProfileField
                  label="Full Name"
                  value={fullName}
                  placeholder={"Change your full name here"}
                  setvalue={(val)=>{
                   dispatch(setFullName(val));
                  }}
                  type={"text"}
                ></ProfileField>
              </div>
              <div className="flex-1">
                <ProfileField
                  label="Phone No"
                  value={phoneNo}
                  placeholder={"Change your Phone Number"}
                  setvalue={(val)=>{
                    dispatch(setPhoneNo(val));
                  }}
                  type={"tel"}
                ></ProfileField>
              </div>
              <div className="flex-1">
                <ProfileField
                  label="Date Of Birth"
                  value={dateOfBirth}
                  placeholder={"Change your Date Of Birth"}
                  setvalue={(val)=>{
                    dispatch(setDateOfBirth(val));
                  }}
                  type={"date"}
                ></ProfileField>
              </div>
            </div>
          )}
          {selectedsection == "Security" && (
            <div className="h-full flex flex-col px-[20%]">
              <div className="h-[20%]">
                <TwoFAToggle
                  label={"Enabled or Disabled 2FA: "}
                  setValue={(val)=>{
                    dispatch(setEnabled2FA(val));
                  }}
                  value={enabled2FA}
                ></TwoFAToggle>
              </div>
            </div>
          )}
          {selectedsection == "Chat" && (
            <div className="h-full flex flex-col px-[20%]">
              <div className="h-[20%]">
                <TwoFAToggle
                  label={"Automatic text correction: "}
                  value={autoTextCorrection}
                  setValue={(val)=>{
                    dispatch(setAutoTextCorrection(val));
                  }}
                ></TwoFAToggle>
              </div>
              <div className="h-[20%]">
                <TwoFAToggle
                  label={"Smart text suggestion:"}
                  value={smartTextSuggestion}
                  setValue={(val)=>{
                    dispatch(setSmartTextSuggestion(val));
                  }}
                ></TwoFAToggle>
              </div>
            </div>
          )}
          {selectedsection == "Preference" && (
            <div className="flex flex-row gap-x-2 px-[20%]">
              <h1 className="font-bold text-lg text-[var(--color-muted)]">
                Theme:
              </h1>
              <select
                onChange={(e) => {
                  dispatch(setTheme(e.target.value));
                }}
                className="
    px-4 py-2 border-2 rounded-md text-base font-sans shadow-sm  cursor-pointer
    bg-[var(--color-bg)]
    text-[var(--color-text)]
    border-[var(--color-muted)]
    transition duration-300 ease-in-out
    hover:border-[var(--color-primary)]
    focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)]
  "         value={theme}
             >
                <option value="default-theme">Default</option>
                <option value="modern-dark-purple-theme">
                  modern dark purple
                </option>
                <option value="modern-dark-teal-theme">modern dark teal</option>
                <option value="modern-dark-red-theme">modern dark red</option>
                <option value="modern-dark-green-theme">
                  modern dark green
                </option>
                <option value="modern-dark-orange-theme">
                  modern dark orange
                </option>
              </select>
            </div>
          )}
          {selectedsection == "Notification" && (
            <div className="h-full flex flex-col px-[20%]">
              <div className="h-[20%]">
                <TwoFAToggle
                  label={"Push On Notification: "}
                  value={pushNotification}
                  setValue={(val)=>{
                    dispatch(setPushNotification(val))
                  }}
                ></TwoFAToggle>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
