import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Atlas } from "./pages/Atlas";
import { Country } from "./pages/Country";
import { Home } from "./pages/Home";
import { Method } from "./pages/Method";
import { Simulate } from "./pages/Simulate";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="atlas" element={<Atlas />} />
          <Route path="methode" element={<Method />} />
          <Route path="pays/:id" element={<Country />} />
          <Route path="pays/:id/crise/:crisisId" element={<Simulate />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
