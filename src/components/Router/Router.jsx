import { Routes, Route } from "react-router";
import Home from "../../pages/Home/Home";
import Error404 from "../../pages/Error404/Error404";
import About from "../../pages/About/About";
import HousingDetail from "../../pages/HousingDetail/HousingDetail";

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/housing/:id" element={<HousingDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
}

export default Router;
