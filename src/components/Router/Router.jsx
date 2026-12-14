import { Routes, Route } from 'react-router'
import Home from '../../pages/Home/Home'
import Error from '../../pages/Error/Error'
import About from '../../pages/About/About'
import LocationDetail from '../../pages/LocationDetail/LocationDetail'


function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/location" element={<LocationDetail />} />
      <Route path="/location/:id" element={<LocationDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<Error />} />
    </Routes>
  )
}

export default Router

