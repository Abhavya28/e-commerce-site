
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layouts/navbar";
import HomePage from "./components/pages/homePage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage /> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
