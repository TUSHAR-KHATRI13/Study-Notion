import "./App.css";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { useState } from "react";
function App() {
  const [isLoggedIn, setLoggedIn] = useState(true);
  return (
    <div>
      <Navbar login={isLoggedIn} setLogin={setLoggedIn} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/login" element={<Login setIsLoggedIn = {setLoggedIn} />}/>

        <Route path="/signup" element={<Signup setIsLoggedIn = {setLoggedIn}  />}/>
      </Routes>
    </div>
  );
}

export default App;
