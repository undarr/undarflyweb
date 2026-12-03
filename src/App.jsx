import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Story from './pages/Story'
import Projects from './pages/Projects'
import Algeble from './pages/Algeble'
import Decryptinator from './pages/Decryptinator'
import Ucm from './pages/Ucm'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="story" element={<Story />} />
        <Route path="projects" element={<Projects />} />
        <Route path="algeble" element={<Algeble />} />
        <Route path="decryptinator" element={<Decryptinator />} />
        <Route path="ucm" element={<Ucm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
