
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/navbar";
import HomePage from "./components/pages/homePage";
import Login from "./components/pages/login";
import Register from "./components/pages/register";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage /> } />
        <Route path="/login" element={<Login /> } />
        <Route path="/register" element={<Register /> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
