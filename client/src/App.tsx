import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import PasarList from "./pages/PasarList";
import DenahPasar from "./pages/DenahPasar";
import KiosList from "./pages/KiosList";
import KiosDetail from "./pages/KiosDetail";
import ProdukDetail from "./pages/ProdukDetail";
import Masuk from "./pages/Masuk";
import PedagangDashboard from "./pages/PedagangDashboard";
import RequireRole from "./components/RequireRole";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pasar" element={<PasarList />} />
        <Route path="/pasar/:id" element={<DenahPasar />} />
        <Route path="/kios" element={<KiosList />} />
        <Route path="/kios/:id" element={<KiosDetail />} />
        <Route path="/produk/:id" element={<ProdukDetail />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route
          path="/pedagang"
          element={
            <RequireRole role="pedagang">
              <PedagangDashboard />
            </RequireRole>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
