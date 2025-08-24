
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  fullName: "Xyrus Crush",
  phoneNo: "8945870015",
  dateOfBirth: "1900/01/01",
  theme: "default-theme",
  pushNotification: false,
  enabled2FA: false,
  autoTextCorrection: false,
  smartTextSuggestion: false,
  email: "xyruscrush1234567890@gmail.com",
  password: "1234"
};

const userInfoSlice = createSlice({
  name: "userInfo", 
  initialState,
  reducers: {
    setFullName: (state, action) => {
      state.fullName = action.payload;
    },
    setDateOfBirth: (state, action) => {
      state.dateOfBirth = action.payload;
    },
    setPhoneNo: (state, action) => {
      state.phoneNo = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setPushNotification: (state, action) => {
      state.pushNotification = action.payload;
    },
    setEnabled2FA: (state, action) => {
      state.enabled2FA = action.payload;
    },
    setAutoTextCorrection: (state, action) => {
      state.autoTextCorrection = action.payload;
    },
    setSmartTextSuggestion: (state, action) => {
      state.smartTextSuggestion = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
  }
});
export const {
  setFullName,
  setDateOfBirth,
  setPhoneNo,
  setTheme,
  setPushNotification,
  setEnabled2FA,
  setAutoTextCorrection,
  setSmartTextSuggestion,
  setEmail,
  setPassword,
} = userInfoSlice.actions;

export default userInfoSlice.reducer;
