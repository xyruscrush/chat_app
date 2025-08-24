import "./App.css";
import LandingPage from "./pages/Landing_page.jsx";
import SignInPage from "./pages/SignIn_page.jsx";
import SignUpPage from "./pages/SIgnUp_page.jsx";
import DashboardPage from "./pages/Dashboard_page.jsx";
import ChatScreen from "./pages/chatscreen_page_mobile.jsx";
import MobileSetting from "./pages/setting_page_mobile.jsx";
import Dashboard_page_mobile from "./pages/Dashboard_page_mobile.jsx";
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/dashboard" element={<DashboardPage/>} />
      <Route path="/chatscreen" element={<ChatScreen />} /> 
      <Route path="/setting" element={<MobileSetting/>}/>
      <Route path="/dashboard_mobile" element={<Dashboard_page_mobile/>}/>
    </Routes>
  );
}

export default App;
