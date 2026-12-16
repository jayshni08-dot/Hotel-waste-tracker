import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import AddWaste from "./pages/AddWaste";
import Dashboard from "./pages/Dashboard";
import ChartPage from "./pages/ChartPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/add-waste" element={<AddWaste />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* NEW CHART PAGE */}
        <Route path="/chart" element={<ChartPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;