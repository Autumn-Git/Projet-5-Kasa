import { Routes, Route } from 'react-router'
import Home from '../../pages/Home/Home'
import Error from '../../pages/Error/Error'


function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Error />} />
    </Routes>
  )
}

export default Router

