import { Routes, Route } from 'react-router'
import Home from '../../pages/Home/Home'
import Error from '../../pages/Error/Error'
import About from '../../pages/About/About'
// import ProjectDetail from '../../pages/HousingProfileDetail/HousingProfileDetail'


function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      {/* <Route path="/housing" element={<ProjectDetail />} />
      <Route path="/housing/:id" element={<ProjectDetail />} /> */}
      <Route path="*" element={<Error />} />
    </Routes>
  )
}

export default Router

