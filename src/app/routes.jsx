import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '../layouts/SiteLayout'
import { About } from '../pages/About'
import { Home } from '../pages/Home'
import { Industries } from '../pages/Industries'
import { Services } from '../pages/Services'
import { StartProject } from '../pages/StartProject'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="industries" element={<Industries />} />
        <Route path="about" element={<About />} />
        <Route path="start-a-project" element={<StartProject />} />
      </Route>
    </Routes>
  )
}
