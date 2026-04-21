//... src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CafeProvider } from "./context/CafeProvider"

import CafeList from "./pages/CafeList";
import CafeDetail from "./pages/CafeDetail";
import CafeFavorites from "./pages/CafeFavorites";
import Mood from "./pages/Mood";
import CafeMap from "./pages/CafeMap";
import Map from "./pages/Map";

function App() {
  return (
    <CafeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CafeList />} />
          
          <Route path="/detail/:id" element={<CafeDetail />} />
          <Route path="/favorites" element={<CafeFavorites />} />
          <Route path="/mood" element={<Mood />} />
          <Route path="/mood/:type" element={<CafeList />} />
          <Route path="/map" element={<Map />} />
        </Routes>
      </BrowserRouter>
    </CafeProvider>
  );
}

export default App;