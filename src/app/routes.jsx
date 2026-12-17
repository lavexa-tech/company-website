import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '../layouts/SiteLayout'
import { About } from '../pages/About'
import { Careers } from '../pages/Careers'
import { CaseStudies } from '../pages/CaseStudies'
import { Home } from '../pages/Home'
import { Industries } from '../pages/Industries'
import { Services } from '../pages/Services'
import { StartProject } from '../pages/StartProject'
import { VisionMission } from '../pages/VisionMission'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="industries" element={<Industries />} />
        <Route path="about" element={<About />} />
        <Route path="vision-mission" element={<VisionMission />} />
        <Route path="careers" element={<Careers />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="start-a-project" element={<StartProject />} />
      </Route>
    </Routes>
  )
}
