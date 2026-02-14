import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Watchlist from "./pages/Watchlist.jsx";
import CompanyDetails from "./pages/CompanyDetails.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/company/:name" element={<CompanyDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
