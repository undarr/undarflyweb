import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ComingSoon from './pages/ComingSoon'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="profile" element={<ComingSoon title="Profile" />} />
        <Route path="story" element={<ComingSoon title="Story" />} />
        <Route path="projects" element={<ComingSoon title="Projects" />} />
        <Route path="algeble" element={<ComingSoon title="Algeble 1 & 2" />} />
        <Route path="decryptinator" element={<ComingSoon title="Decryptinator" />} />
        <Route path="ucm" element={<ComingSoon title="UCM" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
